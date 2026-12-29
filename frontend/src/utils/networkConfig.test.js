import {
  getExplorerAddressUrl,
  getExplorerBaseUrl,
  getExplorerTxUrl,
  getMetaMaskDeepLink,
  isMobileBrowser,
  shortenAddress,
} from "./networkConfig";

test("resolves explorer URLs for known networks and ignores local chain", () => {
  expect(getExplorerBaseUrl("11155111", "")).toBe("https://sepolia.etherscan.io");
  expect(getExplorerBaseUrl("31337", "")).toBe("");
  expect(getExplorerBaseUrl("31337", "https://custom.scan/")).toBe("https://custom.scan");

  expect(getExplorerTxUrl("0xabc", "11155111", "")).toBe(
    "https://sepolia.etherscan.io/tx/0xabc"
  );
  expect(getExplorerAddressUrl("0x123", "11155111", "")).toBe(
    "https://sepolia.etherscan.io/address/0x123"
  );
  expect(getExplorerTxUrl("0xabc", "31337", "")).toBe("");
});

test("shortens addresses cleanly", () => {
  expect(shortenAddress("")).toBe("");
  expect(shortenAddress("0x1234567890abcdef1234567890abcdef12345678")).toBe(
    "0x1234...5678"
  );
  expect(shortenAddress("0x1234567890abcdef1234567890abcdef12345678", 4, 3)).toBe(
    "0x12...678"
  );
});

test("detects mobile user agents and builds MetaMask deep links only for deployed hosts", () => {
  expect(isMobileBrowser("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)")).toBe(true);
  expect(isMobileBrowser("Mozilla/5.0 (Windows NT 10.0; Win64; x64)")).toBe(false);

  expect(
    getMetaMaskDeepLink({
      host: "nftix.onrender.com",
      pathname: "/",
      search: "",
    })
  ).toBe("https://metamask.app.link/dapp/nftix.onrender.com/");

  expect(
    getMetaMaskDeepLink({
      host: "localhost:3000",
      pathname: "/",
      search: "",
    })
  ).toBe("");
});
