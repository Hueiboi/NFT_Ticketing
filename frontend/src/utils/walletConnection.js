import { ethers } from "ethers";

// Mobile wallet account permissions can be scoped to the active chain.
// Switch first, then request accounts on that chain, never reuse the old list.
export async function connectWalletAccount(ethereum, ensureNetwork, chainId, refreshPermissions = false) {
  await ensureNetwork();
  if (refreshPermissions) {
    try {
      await ethereum.request({
        method: "wallet_requestPermissions",
        params: [{ eth_accounts: {} }],
      });
    } catch (error) {
      if (error?.code !== 4200 && error?.code !== -32601) throw error;
    }
  }
  const accounts = await ethereum.request({ method: "eth_requestAccounts" });
  const currentChain = await ethereum.request({ method: "eth_chainId" });
  if (Number(currentChain) !== Number(chainId)) {
    throw new Error("Ví chưa ở đúng mạng của ứng dụng. Hãy chọn đúng mạng rồi kết nối lại.");
  }
  const address = accounts?.[0];
  if (!ethers.utils.isAddress(address || "")) {
    throw new Error("MetaMask chưa cấp địa chỉ tài khoản cho website trên mạng này. Hãy cấp lại quyền kết nối ví.");
  }
  return ethers.utils.getAddress(address);
}
