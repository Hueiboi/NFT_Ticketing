import { fetchOwnedTickets, runInBatches } from "./rpcHelpers";

describe("runInBatches", () => {
  test("preserves item order and enforces concurrency batch size", async () => {
    let active = 0;
    let maxActive = 0;

    const results = await runInBatches([1, 2, 3, 4, 5, 6, 7], 3, async (item) => {
      active += 1;
      maxActive = Math.max(maxActive, active);
      await Promise.resolve();
      active -= 1;
      return item * 10;
    });

    expect(results).toEqual([10, 20, 30, 40, 50, 60, 70]);
    expect(maxActive).toBeLessThanOrEqual(3);
  });

  test("returns empty array for empty input", async () => {
    expect(await runInBatches([], 5, jest.fn())).toEqual([]);
  });
});

describe("fetchOwnedTickets", () => {
  const user = "0xAbC0000000000000000000000000000000000001";
  const userLower = user.toLowerCase();
  const other = "0xDeF0000000000000000000000000000000000002";

  test("returns immediately with 0 RPC calls when myTicketsNum is 0", async () => {
    const mockEvent = {
      filters: { Transfer: jest.fn() },
      queryFilter: jest.fn(),
      ownerOf: jest.fn(),
      isUsed: jest.fn(),
    };

    const result = await fetchOwnedTickets(mockEvent, user, userLower, 0, 500);
    expect(result).toEqual({ myTickets: [], myTicketsID: [] });
    expect(mockEvent.queryFilter).not.toHaveBeenCalled();
    expect(mockEvent.ownerOf).not.toHaveBeenCalled();
    expect(mockEvent.isUsed).not.toHaveBeenCalled();
  });

  test("uses Transfer logs, deduplicates, filters transferred-out tokens, and sorts ascending", async () => {
    const owners = { 5: user, 2: other, 1: user };
    const usedMap = { 5: true, 1: false };
    const mockEvent = {
      filters: { Transfer: jest.fn().mockReturnValue("transfer-filter") },
      queryFilter: jest.fn().mockResolvedValue([
        { args: { tokenId: { toNumber: () => 5 } } },
        { args: { tokenId: { toNumber: () => 2 } } },
        { args: { tokenId: { toNumber: () => 5 } } }, // duplicate
        { args: { tokenId: { toNumber: () => 1 } } },
      ]),
      ownerOf: jest.fn(async (id) => owners[id]),
      isUsed: jest.fn(async (id) => usedMap[id]),
    };

    const result = await fetchOwnedTickets(mockEvent, user, userLower, 2, 100);
    expect(mockEvent.filters.Transfer).toHaveBeenCalledWith(null, user);
    expect(mockEvent.queryFilter).toHaveBeenCalledWith("transfer-filter", 0, "latest");
    expect(mockEvent.ownerOf).toHaveBeenCalledTimes(3); // only unique candidates: 5, 2, 1
    expect(mockEvent.isUsed).toHaveBeenCalledTimes(2); // only owned tokens: 5, 1
    expect(result).toEqual({
      myTickets: [
        { ticketID: 1, isUsed: false },
        { ticketID: 5, isUsed: true },
      ],
      myTicketsID: [1, 5],
    });
  });

  test("falls back to batched scan with early stop when queryFilter fails", async () => {
    const mockEvent = {
      filters: { Transfer: jest.fn().mockReturnValue("transfer-filter") },
      queryFilter: jest.fn().mockRejectedValue(new Error("eth_getLogs disabled")),
      ownerOf: jest.fn(async (id) => (id === 0 || id === 2 ? user : other)),
      isUsed: jest.fn(async () => false),
    };

    // batchSize = 3, totalMinted = 50 -> first batch (0, 1, 2) finds all 2 owned tickets and stops!
    const result = await fetchOwnedTickets(mockEvent, user, userLower, 2, 50, 3);
    expect(result).toEqual({
      myTickets: [
        { ticketID: 0, isUsed: false },
        { ticketID: 2, isUsed: false },
      ],
      myTicketsID: [0, 2],
    });
    expect(mockEvent.ownerOf).toHaveBeenCalledTimes(3);
  });
});
