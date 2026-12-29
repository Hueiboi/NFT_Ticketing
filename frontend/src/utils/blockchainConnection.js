import { ethers } from "ethers";

export async function validateBlockchainConnection(provider, address, chainId, networkName) {
  if (!ethers.utils.isAddress(address || "")) {
    throw new Error("REACT_APP_EVENT_CREATOR_ADDRESS không phải địa chỉ contract hợp lệ.");
  }
  const network = await provider.getNetwork();
  if (Number(network.chainId) !== Number(chainId)) {
    throw new Error(`RPC/ví đang ở Chain ID ${network.chainId}, nhưng ứng dụng yêu cầu ${networkName} (Chain ID ${chainId}).`);
  }
  const code = await provider.getCode(address);
  if (code === "0x") {
    throw new Error(`Không có contract tại ${address} trên ${networkName} (Chain ID ${chainId}). Kiểm tra REACT_APP_EVENT_CREATOR_ADDRESS và mạng đã deploy.`);
  }
}

export function getBlockchainLoadError(error, stage, networkName, chainId) {
  const details = [error?.message, error?.error?.message, error?.data?.message]
    .filter(Boolean).join(" ");
  if (/too many requests|too many errors|rate limit|\b429\b/i.test(details)) {
    return "RPC đang giới hạn số yêu cầu. Thử lại sau hoặc đổi RPC của ứng dụng/ví đang sử dụng.";
  }
  if (error?.code === "NETWORK_ERROR" || error?.code === "SERVER_ERROR" || error?.code === "TIMEOUT") {
    return `Không truy cập được RPC của ${networkName} (Chain ID ${chainId}). Kiểm tra URL, quyền truy cập/CORS và giới hạn của nhà cung cấp RPC; nếu đã kết nối ví, kiểm tra RPC trong ví.`;
  }
  if (stage === "connection") {
    // Our validation errors contain only public addresses and network IDs.
    if (!error?.code && /^(REACT_APP_EVENT_CREATOR_ADDRESS|RPC\/ví đang ở|Không có contract tại)/.test(details)) return error.message;
    return `Không kiểm tra được kết nối ${networkName} (Chain ID ${chainId}). Kiểm tra RPC của ứng dụng/ví.`;
  }
  if (stage === "factory") {
    return "RPC đã kết nối và địa chỉ có contract, nhưng không đọc được getEvents(). Kiểm tra địa chỉ EventCreator và ABI đúng phiên bản đã deploy.";
  }
  return "Đã đọc được danh sách sự kiện nhưng không tải được dữ liệu chi tiết. Kiểm tra phiên bản contract Event/ABI và thử tải lại.";
}
