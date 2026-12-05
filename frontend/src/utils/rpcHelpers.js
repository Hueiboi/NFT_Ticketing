/**
 * Execute an async worker over `items` in bounded concurrent batches,
 * preserving the original item order.
 */
export async function runInBatches(items, batchSize, worker) {
  if (!items || items.length === 0) {
    return [];
  }

  const size = Math.max(1, batchSize || 1);
  const results = [];

  for (let i = 0; i < items.length; i += size) {
    const chunk = items.slice(i, i + size);
    const chunkResults = await Promise.all(
      chunk.map((item, offset) => worker(item, i + offset))
    );
    results.push(...chunkResults);
  }

  return results;
}

async function checkCandidateBatch(thisEvent, ids, currentUser, stopAtCount, batchSize) {
  const matched = [];
  const size = Math.max(1, batchSize || 20);

  for (let i = 0; i < ids.length; i += size) {
    const chunk = ids.slice(i, i + size);
    const chunkMatches = await Promise.all(
      chunk.map(async (tokenId) => {
        try {
          const ticketOwner = await thisEvent.ownerOf(tokenId);
          if (ticketOwner.toLowerCase() === currentUser) {
            const used = await thisEvent.isUsed(tokenId);
            return { ticketID: tokenId, isUsed: used };
          }
        } catch {
          // Skip invalid or non-existent token IDs
        }
        return null;
      })
    );

    for (const item of chunkMatches) {
      if (item !== null) {
        matched.push(item);
      }
    }

    if (stopAtCount && matched.length >= stopAtCount) {
      break;
    }
  }

  matched.sort((a, b) => a.ticketID - b.ticketID);
  return {
    myTickets: matched,
    myTicketsID: matched.map((t) => t.ticketID),
  };
}

/**
 * Fetch tickets currently owned by `addr` (`currentUser` lowercase) for an Event contract.
 * - Fast-exits with 0 RPC calls when `myTicketsNum === 0`.
 * - Primary path: queries ERC-721 `Transfer(null, addr)` event logs (1 RPC call),
 *   deduplicates candidate tokenIds, and verifies current ownership + `isUsed` in batches.
 * - Fallback path: if `queryFilter` fails or returns fewer than `myTicketsNum` owned tokens,
 *   scans `0..totalMinted - 1` in parallel batches with early stop at `myTicketsNum`.
 */
export async function fetchOwnedTickets(
  thisEvent,
  addr,
  currentUser,
  myTicketsNum,
  totalMinted,
  batchSize = 20
) {
  if (!currentUser || !myTicketsNum || myTicketsNum <= 0 || totalMinted <= 0) {
    return { myTickets: [], myTicketsID: [] };
  }

  // Primary path: ERC-721 Transfer(null, addr) log filter
  try {
    if (thisEvent.filters?.Transfer && typeof thisEvent.queryFilter === "function") {
      const filter = thisEvent.filters.Transfer(null, addr);
      const logs = await thisEvent.queryFilter(filter, 0, "latest");

      const candidateSet = new Set();
      for (const log of logs) {
        const rawId = log?.args?.tokenId;
        if (rawId !== undefined && rawId !== null) {
          const id = typeof rawId.toNumber === "function" ? rawId.toNumber() : Number(rawId);
          if (Number.isSafeInteger(id) && id >= 0) {
            candidateSet.add(id);
          }
        }
      }

      const candidateIds = Array.from(candidateSet);
      const result = await checkCandidateBatch(
        thisEvent,
        candidateIds,
        currentUser,
        myTicketsNum,
        batchSize
      );

      if (result.myTickets.length >= myTicketsNum) {
        return result;
      }
    }
  } catch {
    // Fall through to bounded batch scan
  }

  // Fallback path: bounded parallel scan 0..totalMinted-1 with early stop
  const allIds = Array.from({ length: totalMinted }, (_, idx) => idx);
  return checkCandidateBatch(thisEvent, allIds, currentUser, myTicketsNum, batchSize);
}
