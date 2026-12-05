# NFTix — Hệ thống Vé điện tử NFT (Hybrid On-chain / Off-chain)

Hệ thống bán vé và soát vé sự kiện bằng NFT chuẩn **ERC-721** chống làm giả và chống dùng lại vé, xây dựng trên nền tảng **Hardhat + Solidity (`0.8.17`)** và **React + Chakra UI + Ethers.js v5**.

## Tài liệu chuẩn của nhóm

- [roadmap.md](./roadmap.md) — Đặc tả kiến trúc Hybrid, 5 bước Behavior chuẩn và quy ước Payload QR.
- [design.md](./design.md) — Đặc tả giao diện _Minimalist Digital Ticket Pass_ (Light Mode, Ticket Stub UI, Micro-animations).

## Cấu trúc chính

- `contracts/Event.sol`: Factory `EventCreator` và contract `Event` (ERC-721) tối giản (`buyTicket`, `useTicket` với `isUsed`, `setStaff`, `setStage`, `withdrawRevenue`).
- `scripts/deploy.js`: Deploy `EventCreator` và tự động xuất ABI + địa chỉ contract sang `frontend/src/contracts/`.
- `test/Event.js`: Bộ Unit Test Hardhat cho toàn bộ luồng Factory, Mint vé, Soát vé và Rút doanh thu.
- `frontend/`: Giao diện Web3 React kết nối MetaMask.

## Hướng dẫn chạy Local

1. Cài đặt dependencies:
   ```sh
   npm install
   cd frontend && npm install
   ```
2. Chạy Unit Test Smart Contract:

   ```sh

   ```

3. Khởi chạy node Blockchain local (Terminal 1):
   ```sh
   npx hardhat node
   ```
4. Deploy contract lên localhost (Terminal 2):
   ```sh
   npx hardhat run scripts/deploy.js --network localhost
   ```
5. Chạy Frontend (Terminal 3):
   ```sh
   cd frontend
   npm start
   ```
6. Cấu hình MetaMask kết nối mạng **Localhost 8545** (`Chain ID: 31337`). Nếu gặp lỗi `Nonce too high` sau khi restart `npx hardhat node`, vào **MetaMask → Settings → Advanced → Clear activity tab data**.

## Dynamic QR

1. Ví người mua mở **My Tickets → Lấy mã QR** và xác nhận chữ ký trên MetaMask (không tốn gas).
2. QR chứa `{ contractAddress, tokenId, timestamp, signature }`, ký đúng chuỗi `${contractAddress}:${tokenId}:${timestamp}`. Hiệu lực 30 giây tính từ lúc tạo yêu cầu ký; nếu ký quá lâu, hãy tạo lại mã. Có đếm ngược, thanh thời gian, **Làm mới mã QR** và **Copy chuỗi QR**.
3. Chuyển sự kiện sang **CheckinOpen**. Ví ban tổ chức hoặc nhân viên được cấp quyền mở **Entry Gate**, chọn sự kiện rồi bật camera hoặc dán chuỗi QR. Camera dùng HTTPS hoặc localhost và cần được cấp quyền trong trình duyệt.
4. Gate kiểm tra thời hạn, chữ ký, chủ sở hữu NFT hiện tại, trạng thái chưa dùng và quyền nhân viên trước khi yêu cầu giao dịch `useTicket`. Sau khi giao dịch được xác nhận, hiển thị thông báo thành công và transaction hash. NFT vẫn ở trong ví.

Khi demo trên cùng máy, có thể sao chép QR rồi chuyển sang ví nhân viên và dán trong 30 giây. Làm mới QR là thao tác thủ công vì mỗi mã cần một chữ ký mới. Đồng hồ hai thiết bị cần đồng bộ. Mã cũ còn hiệu lực đến hết thời hạn của chính nó; sau khi check-in, trạng thái `isUsed` chặn dùng lại.

Theo kiến trúc Hybrid hiện tại, chữ ký và thời hạn QR được kiểm tra ở frontend tại thời điểm soát vé, còn smart contract kiểm tra quyền nhân viên và khóa vé đã dùng. Thời gian chờ xác nhận MetaMask hoặc mining không kéo dài thời hạn hiển thị QR; contract không tự xác thực payload QR.

Kiểm thử frontend: chạy `npm test -- --watchAll=false --runInBand` trong `frontend/`. Build: `npm run build`.

## HTTPS local và điện thoại

Trên Windows x64, chạy tại thư mục gốc dự án, thay IP bằng IPv4 Wi-Fi của laptop:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/setup-local-https.ps1 -LanIP 192.168.1.51
```

Script tải mkcert v1.4.4 từ GitHub chính thức, tạo CA riêng cho dự án và chứng chỉ cho IP LAN, `localhost`, `127.0.0.1`, `::1`. File chứng chỉ/khóa nằm trong `.local-https/`; cấu hình HTTPS nằm trong `frontend/.env.development.local`. Các file này được Git bỏ qua. Chạy lại script khi IP LAN thay đổi; CA hiện có được giữ lại.

1. Chuyển **chỉ file `.local-https/rootCA.cer`** sang điện thoại và cài làm CA tin cậy. iPhone/iPad: cài profile chứng chỉ trong Settings, rồi bật full trust tại General → About → Certificate Trust Settings. Android: tìm mục cài CA certificate trong phần Security; tên menu tùy thiết bị. Một số ứng dụng Android không tin CA do người dùng cài dù Chrome đã tin.
2. Trên laptop, có thể tin cậy CA cho tài khoản Windows hiện tại bằng `Import-Certificate -FilePath .local-https/rootCA.cer -CertStoreLocation Cert:\CurrentUser\Root`. Cài CA là thao tác riêng; script không tự sửa kho chứng chỉ hệ thống.
3. Chạy `npx hardhat node --hostname 127.0.0.1`. Nếu là node mới, deploy lại bằng `npx hardhat run scripts/deploy.js --network localhost`.
4. Trong `frontend/`, chạy `npm start`. Nếu dev server đang chạy, khởi động lại để nạp chứng chỉ và proxy.
5. Điện thoại cùng Wi-Fi mở `https://192.168.1.51:3000` bằng trình duyệt trong MetaMask Mobile. Trong mạng Hardhat (`31337`, ký hiệu `ETH`), đặt RPC là `https://192.168.1.51:3000/rpc`. Dùng tài khoản test Hardhat có ETH local. Chỉ cần cho phép cổng 3000 trên Windows Firewall ở mạng Private/LAN; RPC 8545 có thể giữ ở loopback.

Camera cần kết nối HTTPS được tin cậy; bỏ qua cảnh báo chứng chỉ không thay thế bước cài CA. Nếu MetaMask trên Android không chấp nhận CA người dùng, cần dùng địa chỉ HTTPS với chứng chỉ công khai được tin cậy hoặc dùng laptop làm cổng quét. Không chia sẻ các file `*-key.pem`. Chỉ dùng cấu hình này trong LAN để thử nghiệm; gỡ CA khỏi thiết bị khi không còn cần.

Proxy `/rpc` chỉ hoạt động với `npm start`, không được đóng gói trong production build. Khi triển khai production cần cấu hình reverse proxy riêng hoặc RPC HTTPS phù hợp. Để trở lại HTTP local, bỏ các thiết lập HTTPS/RPC trong `frontend/.env.development.local` và khởi động lại frontend.

## Triển khai Vercel hoặc Render

Ứng dụng hiện là frontend React tĩnh; smart contract không chạy trên Vercel/Render mà phải được deploy lên blockchain riêng. Đừng dùng địa chỉ contract local `31337` cho người dùng production.

### Chuẩn bị cấu hình blockchain

Deploy `EventCreator` lên mạng blockchain muốn sử dụng, sau đó cấu hình các biến môi trường dưới đây trong phần cài đặt Project/Service của nền tảng trước khi build:

| Biến | Giá trị |
| --- | --- |
| `REACT_APP_RPC_URL` | RPC HTTPS của mạng đã deploy contract |
| `REACT_APP_CHAIN_ID` | Chain ID dạng số thập phân, ví dụ `11155111` cho Sepolia |
| `REACT_APP_CHAIN_NAME` | Tên hiển thị của mạng trong ví |
| `REACT_APP_CURRENCY_SYMBOL` | Ký hiệu coin gốc, ví dụ `ETH` |
| `REACT_APP_EVENT_CREATOR_ADDRESS` | Địa chỉ `EventCreator` trên mạng đó |

Các giá trị `REACT_APP_*` được nhúng vào mã JavaScript gửi tới trình duyệt; không đặt private key, seed phrase hoặc RPC credential bí mật ở đây. Bất kỳ credential nào trong RPC URL cũng sẽ hiển thị công khai cho người truy cập, nên chỉ dùng RPC công khai hoặc credential có giới hạn phù hợp.

### Vercel

Tạo Project từ repository, đặt **Root Directory** là `frontend`, Framework Preset là **Create React App**. Build command `npm run build`, Output Directory `build`; thêm các biến môi trường ở trên cho môi trường cần deploy. `frontend/vercel.json` đã cấu hình fallback cho các URL phía client.

### Render

Tạo **Blueprint** từ repository và Render sẽ đọc [render.yaml](./render.yaml). Điền các biến môi trường được yêu cầu trong dashboard rồi chạy deploy. Cấu hình build/publish và fallback URL phía client đã có trong blueprint.

Nếu website báo không kết nối được Sepolia, kiểm tra `REACT_APP_RPC_URL` trên Render. Giá trị `/rpc` chỉ dùng cho proxy local; trên Static Site, đường dẫn này trả về `index.html`, không phải JSON-RPC. Đổi sang RPC HTTPS của Sepolia và chọn **Save, rebuild, and deploy** vì biến `REACT_APP_*` được nhúng lúc build. Xác minh RPC trả `eth_chainId = 0xaa36a7`, `eth_getCode` tại địa chỉ EventCreator khác `0x`, và gọi được `getEvents()` với ABI của dự án.
