import { validateBlockchainConnection, getBlockchainLoadError } from "./blockchainConnection";

const address = "0x5C1cb0eFc8d51EEA97f0fE1C7C1be1a3C769337c";
const provider = () => ({
  getNetwork: jest.fn().mockResolvedValue({ chainId: 11155111 }),
  getCode: jest.fn().mockResolvedValue("0x6000"),
});

test("accepts deployed contract on the requested chain", async () => {
  await expect(validateBlockchainConnection(provider(), address, "11155111", "Sepolia")).resolves.toBeUndefined();
});

test("rejects wrong chain before looking up bytecode", async () => {
  const rpc = provider();
  rpc.getNetwork.mockResolvedValue({ chainId: 31337 });
  await expect(validateBlockchainConnection(rpc, address, 11155111, "Sepolia")).rejects.toThrow(/31337.*11155111/);
  expect(rpc.getCode).not.toHaveBeenCalled();
});

test("identifies an address with no deployed contract", async () => {
  const rpc = provider();
  rpc.getCode.mockResolvedValue("0x");
  await expect(validateBlockchainConnection(rpc, address, 11155111, "Sepolia")).rejects.toThrow(/Không có contract/);
});

test("rejects malformed addresses before making RPC calls", async () => {
  const rpc = provider();
  await expect(validateBlockchainConnection(rpc, "invalid", 11155111, "Sepolia")).rejects.toThrow(/không phải địa chỉ/);
  expect(rpc.getNetwork).not.toHaveBeenCalled();
});

test("distinguishes factory and event errors without exposing raw RPC URLs", () => {
  const error = { code: "CALL_EXCEPTION", message: "https://rpc.example/secret" };
  expect(getBlockchainLoadError(error, "factory", "Sepolia", 11155111)).toMatch(/getEvents/);
  expect(getBlockchainLoadError(error, "events", "Sepolia", 11155111)).toMatch(/chi tiết/);
  expect(getBlockchainLoadError(error, "factory", "Sepolia", 11155111)).not.toContain("secret");
});

test("identifies rate limits even when wrapped as server errors", () => {
  expect(getBlockchainLoadError({ code: "SERVER_ERROR", error: { message: "429" } }, "factory", "Sepolia", 11155111)).toMatch(/giới hạn/);
});
