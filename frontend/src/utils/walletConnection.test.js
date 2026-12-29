import { connectWalletAccount } from "./walletConnection";

const address = "0x0000000000000000000000000000000000000001";
let ethereum;
let ensureNetwork;
let calls;

beforeEach(() => {
  calls = [];
  ensureNetwork = jest.fn(async () => { calls.push("switch"); });
  ethereum = { request: jest.fn(async ({ method }) => {
    calls.push(method);
    if (method === "eth_requestAccounts") return [address];
    if (method === "eth_chainId") return "0xaa36a7";
    return [];
  }) };
});

test("requests accounts after switching to the target network", async () => {
  await expect(connectWalletAccount(ethereum, ensureNetwork, 11155111)).resolves.toBe(address);
  expect(calls).toEqual(["switch", "eth_requestAccounts", "eth_chainId"]);
});

test("repair requests account permissions on the target network", async () => {
  await connectWalletAccount(ethereum, ensureNetwork, 11155111, true);
  expect(calls).toEqual(["switch", "wallet_requestPermissions", "eth_requestAccounts", "eth_chainId"]);
  expect(ethereum.request).toHaveBeenCalledWith({
    method: "wallet_requestPermissions", params: [{ eth_accounts: {} }],
  });
});

test("cancelled network switch never requests accounts", async () => {
  ensureNetwork.mockRejectedValue({ code: 4001 });
  await expect(connectWalletAccount(ethereum, ensureNetwork, 11155111)).rejects.toEqual({ code: 4001 });
  expect(ethereum.request).not.toHaveBeenCalled();
});

test("permission rejection is not silently retried", async () => {
  ethereum.request.mockRejectedValue({ code: 4001 });
  await expect(connectWalletAccount(ethereum, ensureNetwork, 11155111, true)).rejects.toEqual({ code: 4001 });
  expect(ethereum.request).toHaveBeenCalledTimes(1);
});

test("wallet without permission RPC falls back to account request", async () => {
  ethereum.request.mockRejectedValueOnce({ code: 4200 });
  await expect(connectWalletAccount(ethereum, ensureNetwork, 11155111, true)).resolves.toBe(address);
});

test("network changed during connection is rejected", async () => {
  await expect(connectWalletAccount(ethereum, ensureNetwork, 31337)).rejects.toThrow(/đúng mạng/);
});

test("empty account access is rejected", async () => {
  ethereum.request.mockResolvedValueOnce([]);
  await expect(connectWalletAccount(ethereum, ensureNetwork, 11155111)).rejects.toThrow(/chưa cấp/);
});
