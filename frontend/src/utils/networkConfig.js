const DEFAULT_EXPLORERS = {
  "1": "https://etherscan.io",
  "11155111": "https://sepolia.etherscan.io",
  "17000": "https://holesky.etherscan.io",
  "10": "https://optimistic.etherscan.io",
  "42161": "https://arbiscan.io",
  "8453": "https://basescan.org",
  "84532": "https://sepolia.basescan.org",
  "137": "https://polygonscan.com",
  "80002": "https://amoy.polygonscan.com",
};

export function getExplorerBaseUrl(
  chainId = process.env.REACT_APP_CHAIN_ID || "31337",
  overrideUrl = process.env.REACT_APP_EXPLORER_URL
) {
  const trimmedOverride = (overrideUrl || "").trim().replace(/\/+$/, "");
  if (trimmedOverride) return trimmedOverride;
  return DEFAULT_EXPLORERS[String(chainId)] || "";
}

export function getExplorerTxUrl(txHash, chainId, overrideUrl) {
  const base = getExplorerBaseUrl(chainId, overrideUrl);
  if (!base || !txHash) return "";
  return `${base}/tx/${txHash}`;
}

export function getExplorerAddressUrl(address, chainId, overrideUrl) {
  const base = getExplorerBaseUrl(chainId, overrideUrl);
  if (!base || !address) return "";
  return `${base}/address/${address}`;
}

export function shortenAddress(address, startChars = 6, endChars = 4) {
  if (!address) return "";
  if (address.length <= startChars + endChars + 2) return address;
  return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
}

export function isMobileBrowser(userAgent) {
  const ua =
    userAgent !== undefined
      ? userAgent
      : typeof navigator !== "undefined"
      ? navigator.userAgent || ""
      : "";
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
}

export function getMetaMaskDeepLink(locationObj) {
  const loc =
    locationObj || (typeof window !== "undefined" ? window.location : null);
  if (!loc || !loc.host) return "https://metamask.io/download/";
  const host = loc.host;
  const isLocalHost =
    /^(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?$/i.test(host);
  if (isLocalHost) return "";
  const path = `${loc.pathname || "/"}${loc.search || ""}`;
  return `https://metamask.app.link/dapp/${host}${path}`;
}
