# Ứng dụng Blockchain trong quản lý vé sự kiện (NFTix)

## LỜI CẢM ƠN

Em xin trân trọng cảm ơn giảng viên hướng dẫn và các thầy cô Khoa Công nghệ Thông tin – Trường Đại học Điện lực đã tận tình giảng dạy, truyền đạt nền tảng kiến thức chuyên môn và tạo điều kiện thuận lợi để em thực hiện đề tài "Ứng dụng Blockchain trong quản lý vé sự kiện (NFTix)".

Thông qua quá trình nghiên cứu và xây dựng hệ thống NFTix, em có cơ hội vận dụng kiến thức về lập trình hợp đồng thông minh, phân tích thiết kế hệ thống, phát triển giao diện web và kiểm thử phần mềm vào một bài toán thực tiễn. Quá trình hoàn thiện sản phẩm giúp em hiểu sâu sắc mối liên hệ giữa tính minh bạch của dữ liệu trên chuỗi, quy trình xác thực ngoài chuỗi và trải nghiệm người dùng cuối.

Dù đã nỗ lực hoàn thiện cả phần mềm lẫn nội dung báo cáo, do giới hạn về thời gian và kinh nghiệm thực tế, đề tài khó tránh khỏi những thiếu sót nhất định. Em rất mong nhận được những ý kiến đóng góp quý báu của quý thầy cô để tiếp tục cải thiện và phát triển hệ thống hoàn chỉnh hơn. Em xin chân thành cảm ơn!

## MỤC LỤC

- [LỜI CẢM ƠN](#loi-cam-on)
- [MỤC LỤC](#muc-luc)
- [DANH MỤC TỪ VIẾT TẮT](#danh-muc-tu-viet-tat)
- [DANH MỤC HÌNH ẢNH](#danh-muc-hinh-anh)
- [DANH MỤC BẢNG BIỂU](#danh-muc-bang-bieu)
- [CHƯƠNG 1. TỔNG QUAN VỀ CÔNG NGHỆ BLOCKCHAIN](#chuong-1-tong-quan-ve-cong-nghe-blockchain)
  - [1.1. Khái niệm và lịch sử hình thành](#11-khai-niem-va-lich-su-hinh-thanh)
    - [1.1.1. Các đặc tính cốt lõi: phi tập trung, bất biến, minh bạch](#111-cac-dac-tinh-cot-loi-phi-tap-trung-bat-bien-minh-bach)
    - [1.1.2. Cơ chế đồng thuận (Consensus Mechanism)](#112-co-che-dong-thuan-consensus-mechanism)
    - [1.1.3. Mạng Ethereum — nền tảng Smart Contract hàng đầu](#113-mang-ethereum-nen-tang-smart-contract-hang-dau)
    - [1.1.4. Smart Contract và Ngôn ngữ Solidity](#114-smart-contract-va-ngon-ngu-solidity)
  - [1.2. Khái niệm Smart Contract và vòng đời giao dịch](#12-khai-niem-smart-contract-va-vong-doi-giao-dich)
    - [1.2.1. Ngôn ngữ Solidity — cú pháp và đặc điểm nổi bật](#121-ngon-ngu-solidity-cu-phap-va-dac-diem-noi-bat)
    - [1.2.2. Gas Fee — chi phí thực thi trên Ethereum](#122-gas-fee-chi-phi-thuc-thi-tren-ethereum)
    - [1.2.3. Thư viện OpenZeppelin — chuẩn hóa và bảo mật Smart Contract](#123-thu-vien-openzeppelin-chuan-hoa-va-bao-mat-smart-contract)
  - [1.3. NFT và Chuẩn ERC-721](#13-nft-va-chuan-erc-721)
    - [1.3.1. Fungible Token và Non-Fungible Token (NFT)](#131-fungible-token-va-non-fungible-token-nft)
    - [1.3.2. Chuẩn ERC-721 — cấu trúc và giao diện chuẩn](#132-chuan-erc-721-cau-truc-va-giao-dien-chuan)
    - [1.3.3. Ứng dụng NFT trong vé điện tử sự kiện](#133-ung-dung-nft-trong-ve-dien-tu-su-kien)
  - [1.4. Vấn đề của Hệ thống Vé Truyền thống và Giải pháp NFT](#14-van-de-cua-he-thong-ve-truyen-thong-va-giai-phap-nft)
    - [1.4.1. Thực trạng: vé giả, đầu cơ nâng giá (scalping), thiếu minh bạch](#141-thuc-trang-ve-gia-dau-co-nang-gia-scalping-thieu-minh-bach)
    - [1.4.2. NFT Ticketing — giải pháp chống làm giả và chống dùng lại vé](#142-nft-ticketing-giai-phap-chong-lam-gia-va-chong-dung-lai-ve)
    - [1.4.3. Các hệ thống NFT Ticketing đã triển khai thực tế trên thế giới](#143-cac-he-thong-nft-ticketing-da-trien-khai-thuc-te-tren-the-gioi)
  - [1.5. Kiến trúc Hybrid On-chain / Off-chain](#15-kien-truc-hybrid-on-chain-off-chain)
    - [1.5.1. Khái niệm và lý do phân tầng kiến trúc](#151-khai-niem-va-ly-do-phan-tang-kien-truc)
    - [1.5.2. Tầng dữ liệu On-chain: sở hữu NFT, giá vé, trạng thái sử dụng (isUsed)](#152-tang-du-lieu-on-chain-so-huu-nft-gia-ve-trang-thai-su-dung-isused)
    - [1.5.3. Tầng dữ liệu Off-chain: trải nghiệm người dùng (UX), Dynamic QR, xác thực chữ ký số](#153-tang-du-lieu-off-chain-trai-nghiem-nguoi-dung-ux-dynamic-qr-xac-thuc-chu-ky-so)
- [CHƯƠNG 2. PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG](#chuong-2-phan-tich-va-thiet-ke-he-thong)
  - [2.1. Khảo sát và Xác định Yêu cầu](#21-khao-sat-va-xac-dinh-yeu-cau)
    - [2.1.1. Yêu cầu chức năng (Functional Requirements: UC01 – UC10)](#211-yeu-cau-chuc-nang-functional-requirements-uc01-uc10)
    - [2.1.2. Yêu cầu phi chức năng (Non-functional Requirements)](#212-yeu-cau-phi-chuc-nang-non-functional-requirements)
  - [2.2. Thiết kế Kiến trúc Hệ thống](#22-thiet-ke-kien-truc-he-thong)
    - [2.2.1. Sơ đồ kiến trúc tổng thể Hybrid On-chain / Off-chain](#221-so-do-kien-truc-tong-the-hybrid-on-chain-off-chain)
    - [2.2.2. Sơ đồ Use Case tổng quan](#222-so-do-use-case-tong-quan)
    - [2.2.3. Mô hình Factory Pattern: EventCreator và Event](#223-mo-hinh-factory-pattern-eventcreator-va-event)
  - [2.3. Thiết kế Smart Contract](#23-thiet-ke-smart-contract)
    - [2.3.1. Sơ đồ lớp (Class Diagram) Smart Contract](#231-so-do-lop-class-diagram-smart-contract)
    - [2.3.2. Thiết kế hợp đồng quản lý EventCreator](#232-thiet-ke-hop-dong-quan-ly-eventcreator)
    - [2.3.3. Thiết kế hợp đồng sự kiện Event kế thừa chuẩn ERC721](#233-thiet-ke-hop-dong-su-kien-event-ke-thua-chuan-erc721)
    - [2.3.4. Vòng đời sự kiện theo giai đoạn (Prep, Active, CheckinOpen, Closed)](#234-vong-doi-su-kien-theo-giai-doan-prep-active-checkinopen-closed)
  - [2.4. Thiết kế Luồng Nghiệp vụ Chính](#24-thiet-ke-luong-nghiep-vu-chinh)
    - [2.4.1. Luồng nghiệp vụ chuẩn 5 bước (Kết nối ví – Mint vé – Sinh Dynamic QR – Soát vé – Pop-up TxHash)](#241-luong-nghiep-vu-chuan-5-buoc-ket-noi-vi-mint-ve-sinh-dynamic-qr-soat-ve-pop-up-txhash)
    - [2.4.2. Sơ đồ tuần tự (Sequence Diagram) luồng mua vé](#242-so-do-tuan-tu-sequence-diagram-luong-mua-ve)
    - [2.4.3. Sơ đồ tuần tự luồng soát vé và cơ chế xác thực 4 lớp](#243-so-do-tuan-tu-luong-soat-ve-va-co-che-xac-thuc-4-lop)
  - [2.5. Thiết kế Giao diện Người dùng (UI/UX)](#25-thiet-ke-giao-dien-nguoi-dung-uiux)
    - [2.5.1. Hệ thống thiết kế giao diện (Design System) theo phong cách Web3 Dark](#251-he-thong-thiet-ke-giao-dien-design-system-theo-phong-cach-web3-dark)
    - [2.5.2. Thiết kế wireframe bốn màn hình chính](#252-thiet-ke-wireframe-bon-man-hinh-chinh)
    - [2.5.3. Thiết kế chuẩn dữ liệu Payload cho Dynamic QR](#253-thiet-ke-chuan-du-lieu-payload-cho-dynamic-qr)
- [CHƯƠNG 3. CÀI ĐẶT VÀ TRIỂN KHAI](#chuong-3-cai-dat-va-trien-khai)
  - [3.1. Môi trường và Công cụ Phát triển](#31-moi-truong-va-cong-cu-phat-trien)
    - [3.1.1. Công nghệ Smart Contract (Solidity ^0.8.17, OpenZeppelin ^4.9.3, Hardhat ^2.12.5)](#311-cong-nghe-smart-contract-solidity-0817-openzeppelin-493-hardhat-2125)
    - [3.1.2. Công nghệ Frontend (React 18, Chakra UI, Ethers.js v5 và thư viện QR)](#312-cong-nghe-frontend-react-18-chakra-ui-ethersjs-v5-va-thu-vien-qr)
    - [3.1.3. Cấu hình môi trường mạng cục bộ (hardhat.config.js)](#313-cau-hinh-moi-truong-mang-cuc-bo-hardhatconfigjs)
  - [3.2. Triển khai Smart Contract](#32-trien-khai-smart-contract)
    - [3.2.1. Cài đặt và phân tích chi tiết mã nguồn contracts/Event.sol (EventCreator và Event)](#321-cai-dat-va-phan-tich-chi-tiet-ma-nguon-contractseventsol-eventcreator-va-event)
    - [3.2.2. Kịch bản triển khai scripts/deploy.js — quy trình deploy và xuất tệp ABI](#322-kich-ban-trien-khai-scriptsdeployjs-quy-trinh-deploy-va-xuat-tep-abi)
    - [3.2.3. Kết quả biên dịch hợp đồng thông minh (artifacts/contracts/Event.sol/)](#323-ket-qua-bien-dich-hop-dong-thong-minh-artifactscontractseventsol)
  - [3.3. Phát triển Frontend](#33-phat-trien-frontend)
    - [3.3.1. Tổ chức cấu trúc thư mục mã nguồn frontend/src/](#331-to-chuc-cau-truc-thu-muc-ma-nguon-frontendsrc)
    - [3.3.2. Thành phần gốc Dapp.js: kết nối ví, provider và state](#332-thanh-phan-goc-dappjs-ket-noi-vi-provider-va-state)
    - [3.3.3. Màn hình 1 (BuyTickets.js): Khám phá danh sách sự kiện và khởi tạo giao dịch mua vé](#333-man-hinh-1-buyticketsjs-kham-pha-danh-sach-su-kien-va-khoi-tao-giao-dich-mua-ve)
    - [3.3.4. Màn hình 2 (MyTickets.js & TicketQrModal.js): Thanh toán đúc vé NFT và hiển thị Dynamic QR](#334-man-hinh-2-myticketsjs-ticketqrmodaljs-thanh-toan-duc-ve-nft-va-hien-thi-dynamic-qr)
    - [3.3.5. Cơ chế sinh, ký số và làm mới Dynamic QR (utils/ticketQr.js)](#335-co-che-sinh-ky-so-va-lam-moi-dynamic-qr-utilsticketqrjs)
    - [3.3.6. Màn hình 3 (EntryGate.js & QrScanner.js): Quét mã QR, xác thực 4 lớp và ghi nhận sử dụng vé](#336-man-hinh-3-entrygatejs-qrscannerjs-quet-ma-qr-xac-thuc-4-lop-va-ghi-nhan-su-dung-ve)
    - [3.3.7. Màn hình 4 (MyEvents.js & CreateEvent.js): Quản lý sự kiện, phân quyền nhân viên và rút doanh thu](#337-man-hinh-4-myeventsjs-createeventjs-quan-ly-su-kien-phan-quyen-nhan-vien-va-rut-doanh-thu)
- [CHƯƠNG 4. KIỂM THỬ VÀ ĐÁNH GIÁ](#chuong-4-kiem-thu-va-danh-gia)
  - [4.1. Chiến lược Kiểm thử](#41-chien-luoc-kiem-thu)
    - [4.1.1. Phạm vi kiểm thử: Smart Contract (Unit Test) và Frontend (Component Test)](#411-pham-vi-kiem-thu-smart-contract-unit-test-va-frontend-component-test)
    - [4.1.2. Công cụ kiểm thử tự động: Hardhat, Chai, @nomicfoundation/hardhat-chai-matchers](#412-cong-cu-kiem-thu-tu-dong-hardhat-chai-nomicfoundationhardhat-chai-matchers)
    - [4.1.3. Kỹ thuật tối ưu môi trường kiểm thử bằng loadFixture()](#413-ky-thuat-toi-uu-moi-truong-kiem-thu-bang-loadfixture)
  - [4.2. Kiểm thử Smart Contract (test/Event.js)](#42-kiem-thu-smart-contract-testeventjs)
    - [4.2.1. Nhóm kiểm thử EventCreator Factory (tạo và liệt kê sự kiện)](#421-nhom-kiem-thu-eventcreator-factory-tao-va-liet-ke-su-kien)
    - [4.2.2. Nhóm kiểm thử Event Deployment & Constructor (khởi tạo biến trạng thái và kiểm tra điều kiện đầu vào)](#422-nhom-kiem-thu-event-deployment-constructor-khoi-tao-bien-trang-thai-va-kiem-tra-dieu-kien-dau-vao)
    - [4.2.3. Nhóm kiểm thử Stage Management (chuyển đổi giai đoạn và phân quyền chủ sở hữu)](#423-nhom-kiem-thu-stage-management-chuyen-doi-giai-doan-va-phan-quyen-chu-so-huu)
    - [4.2.4. Nhóm kiểm thử Purchasing & Minting NFTs (buyTicket, đúc NFT tuần tự, kiểm tra giá và số lượng)](#424-nhom-kiem-thu-purchasing-minting-nfts-buyticket-duc-nft-tuan-tu-kiem-tra-gia-va-so-luong)
    - [4.2.5. Nhóm kiểm thử Staff Authorization & Gate Check-in (cấp quyền nhân viên, soát vé và chống dùng lại vé)](#425-nhom-kiem-thu-staff-authorization-gate-check-in-cap-quyen-nhan-vien-soat-ve-va-chong-dung-lai-ve)
    - [4.2.6. Nhóm kiểm thử Organizer Revenue Checkout (withdrawRevenue, kiểm tra biến động số dư ETH)](#426-nhom-kiem-thu-organizer-revenue-checkout-withdrawrevenue-kiem-tra-bien-dong-so-du-eth)
    - [4.2.7. Tổng hợp kết quả kiểm thử tự động: 12/12 ca đạt](#427-tong-hop-ket-qua-kiem-thu-tu-dong-1212-ca-dat)
  - [4.3. Kiểm thử Thành phần Frontend](#43-kiem-thu-thanh-phan-frontend)
    - [4.3.1. Kiểm thử logic tạo và xác thực mã QR động (ticketQr.test.js)](#431-kiem-thu-logic-tao-va-xac-thuc-ma-qr-dong-ticketqrtestjs)
    - [4.3.2. Kiểm thử giao diện hiển thị mã QR và bộ đếm ngược (TicketQrModal.test.js)](#432-kiem-thu-giao-dien-hien-thi-ma-qr-va-bo-dem-nguoc-ticketqrmodaltestjs)
    - [4.3.3. Kiểm thử tích hợp webcam quét mã QR (QrScanner.test.js)](#433-kiem-thu-tich-hop-webcam-quet-ma-qr-qrscannertestjs)
    - [4.3.4. Kiểm thử luồng soát vé xác thực 4 lớp (EntryGate.test.js)](#434-kiem-thu-luong-soat-ve-xac-thuc-4-lop-entrygatetestjs)
    - [4.3.5. Kiểm thử Tích hợp — Luồng Demo 5 Bước Toàn trình](#435-kiem-thu-tich-hop-luong-demo-5-buoc-toan-trinh)
- [CHƯƠNG 5. KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN](#chuong-5-ket-luan-va-huong-phat-trien)
  - [5.1. Kết quả đạt được](#51-ket-qua-dat-duoc)
  - [5.2. Hạn chế còn tồn tại](#52-han-che-con-ton-tai)
  - [5.3. Hướng phát triển trong tương lai](#53-huong-phat-trien-trong-tuong-lai)
    - [5.3.1. Phương án tối ưu hóa tầng đọc dữ liệu JSON-RPC cho Dapp.js](#531-phuong-an-toi-uu-hoa-tang-doc-du-lieu-json-rpc-cho-dappjs)
- [TÀI LIỆU THAM KHẢO](#tai-lieu-tham-khao)

## DANH MỤC TỪ VIẾT TẮT

| Từ viết tắt | Tiếng Anh | Diễn giải |
| --- | --- | --- |
| `ABI` | Application Binary Interface | Giao diện nhị phân dùng để mã hóa lời gọi hàm và giải mã dữ liệu khi tương tác với hợp đồng thông minh |
| `API` | Application Programming Interface | Giao diện lập trình ứng dụng cho phép các thành phần phần mềm giao tiếp với nhau |
| `DApp` | Decentralized Application | Ứng dụng phi tập trung kết hợp giao diện người dùng với hợp đồng thông minh trên blockchain |
| `ERC` | Ethereum Request for Comments | Tập tiêu chuẩn kỹ thuật đề xuất cho hợp đồng thông minh và token trên Ethereum |
| `ETH` | Ether | Đồng tiền mã hóa gốc dùng để thanh toán giá trị và phí thực thi trên mạng Ethereum |
| `EVM` | Ethereum Virtual Machine | Máy ảo thực thi bytecode của các hợp đồng thông minh trong hệ sinh thái Ethereum |
| `JSON` | JavaScript Object Notation | Định dạng văn bản nhẹ dùng để biểu diễn và trao đổi dữ liệu có cấu trúc |
| `NFT` | Non-Fungible Token | Token không thể thay thế, đại diện cho quyền sở hữu duy nhất của từng tài sản số hoặc vé sự kiện |
| `PoW / PoS` | Proof of Work / Proof of Stake | Cơ chế đồng thuận bằng chứng công việc / bằng chứng cổ phần trên mạng blockchain |
| `QR` | Quick Response | Mã vạch hai chiều cho phép thiết bị quét giải mã nhanh thông tin vé |
| `RPC` | Remote Procedure Call | Giao thức gọi thủ tục từ xa để ứng dụng đọc dữ liệu và gửi giao dịch tới nút blockchain |
| `TTL` | Time To Live | Thời hạn hiệu lực tối đa của một mã `Dynamic QR` trước khi cần làm mới |
| `TxHash` | Transaction Hash | Mã băm định danh duy nhất của một giao dịch đã gửi lên mạng blockchain |
| `UC / IT` | Use Case / Integration Test | Ca sử dụng nghiệp vụ / Kịch bản kiểm thử tích hợp toàn trình |
| `UI / UX` | User Interface / User Experience | Giao diện người dùng / Trải nghiệm người dùng khi thao tác trên ứng dụng |
| `UML` | Unified Modeling Language | Ngôn ngữ mô hình hóa thống nhất dùng để biểu diễn kiến trúc, ca sử dụng và luồng tuần tự |

## DANH MỤC HÌNH ẢNH

- **Hình 2.1.** Kiến trúc Hybrid On-chain / Off-chain của NFTix
- **Hình 2.2.** Sơ đồ tác nhân và nhóm ca sử dụng
- **Hình 2.3.** Sơ đồ lớp và quan hệ giữa các smart contract
- **Hình 2.4.** Quy trình vòng đời giai đoạn sự kiện
- **Hình 2.5.** Sơ đồ tuần tự luồng mua vé
- **Hình 2.6.** Sơ đồ tuần tự luồng soát vé và bốn lớp kiểm tra
- **Hình 2.7.** Wireframe bốn khu vực giao diện chính
- **Hình 3.1.** Giao diện màn hình `BuyTickets` (Khám phá sự kiện)
- **Hình 3.2.** Giao diện màn hình `MyTickets` (Vé của tôi)
- **Hình 3.3.** Giao diện modal `Dynamic QR` (`TicketQrModal`)
- **Hình 3.4.** Giao diện màn hình quản lý sự kiện `MyEvents`
- **Hình 3.5.** Giao diện khởi tạo sự kiện mới (`CreateEvent`)
- **Hình 3.6.** Giao diện cổng soát vé (`EntryGate`) và kết quả xác thực 4 lớp
- **Hình 3.7.** Modal thông báo giao dịch thành công kèm `TxHash` (`TxSuccessModal`)

## DANH MỤC BẢNG BIỂU

- **Bảng 2.1.** Yêu cầu chức năng và ánh xạ ca sử dụng
- **Bảng 2.2.** Yêu cầu phi chức năng và phương pháp đánh giá
- **Bảng 2.3.** Từ điển dữ liệu hợp đồng `Event`
- **Bảng 2.4.** Đặc tả các hàm ghi trạng thái
- **Bảng 2.5.** Đặc tả payload `Dynamic QR`
- **Bảng 3.1.** Phiên bản và thông số triển khai
- **Bảng 3.2.** Artifact hợp đồng tại thời điểm biên dịch
- **Bảng 4.1.** Kết quả kiểm thử smart contract (`test/Event.js`)
- **Bảng 4.2.** Kết quả kiểm thử thành phần frontend
- **Bảng 4.3.** Kịch bản và kết quả kiểm thử tích hợp toàn trình (`IT01`–`IT07`)
- **Bảng 5.1.** So sánh chi phí lời gọi JSON-RPC trong `Dapp.js` trước và sau phương án tối ưu

## CHƯƠNG 1. TỔNG QUAN VỀ CÔNG NGHỆ BLOCKCHAIN

### 1.1. Khái niệm và lịch sử hình thành

Blockchain là mô hình sổ cái phân tán tổ chức dữ liệu thành các khối liên kết tuần tự bằng hàm băm mật mã, kết hợp cơ chế xác thực chữ ký số và đồng thuận giữa các nút mạng. Từ nền tảng Bitcoin công bố năm 2008 nhằm giải quyết bài toán chi tiêu hai lần không cần trung gian tập trung [1], công nghệ này đã mở rộng sang các nền tảng lập trình hợp đồng thông minh như Ethereum [2]. Trong hệ thống NFTix, blockchain đóng vai trò nguồn chân lý dùng chung để xác minh quyền sở hữu và trạng thái sử dụng của từng tấm vé.

#### 1.1.1. Các đặc tính cốt lõi: phi tập trung, bất biến, minh bạch

Ba đặc tính nền tảng của blockchain quyết định khả năng thay thế cơ chế kiểm tra vé đóng kín bằng quy trình kiểm chứng công khai và nhất quán. Mỗi giao dịch hợp lệ sau khi xác nhận đều để lại dấu vết trạng thái rõ ràng trên sổ cái [2].

- **Phi tập trung:** Trạng thái sổ cái được duy trì và kiểm tra đồng thời bởi nhiều nút theo giao thức chung, giúp loại bỏ điểm phụ thuộc vào một máy chủ đơn lẻ.
- **Bất biến:** Các khối dữ liệu liên kết qua hàm băm mật mã ngăn việc chỉnh sửa trái phép lịch sử giao dịch đã được mạng xác nhận.
- **Minh bạch:** Mọi thành phần tham gia đều có thể truy vấn công khai dữ liệu hợp đồng; trong NFTix, địa chỉ ví sở hữu vé qua `ownerOf` và trạng thái `isUsed` có thể đọc trực tiếp từ chuỗi.

#### 1.1.2. Cơ chế đồng thuận (Consensus Mechanism)

Cơ chế đồng thuận đảm bảo các nút trong mạng phân tán thống nhất về thứ tự khối và tính hợp lệ của các thay đổi trạng thái. Việc lựa chọn cơ chế đồng thuận ảnh hưởng trực tiếp đến tốc độ xác nhận giao dịch và mô hình bảo mật mạng [3].

- **Proof of Work (`PoW`):** Sử dụng năng lực tính toán của các nút đào để tạo khối hợp lệ và ngăn chặn gian lận chuỗi [1], [3].
- **Proof of Stake (`PoS`):** Sử dụng tài sản ký quỹ của các bên xác thực cùng quy tắc thưởng phạt để đạt đồng thuận tiết kiệm năng lượng; đây là cơ chế vận hành hiện tại của Ethereum [3].
- **Môi trường phát triển cục bộ:** NFTix triển khai và kiểm thử hợp đồng trên mạng Hardhat cục bộ (`chainId` `31337`), mô phỏng đầy đủ hành vi thực thi `EVM` để phát triển và xác minh logic giao dịch [13].

#### 1.1.3. Mạng Ethereum — nền tảng Smart Contract hàng đầu

Ethereum mở rộng kiến trúc blockchain từ sổ cái chuyển tiền đơn thuần thành nền tảng tính toán tổng quát thông qua máy ảo `EVM`. Mỗi hợp đồng thông minh được cấp một địa chỉ riêng, chứa mã thực thi và vùng lưu trữ trạng thái bền vững trên mạng [2].

- **Mô hình tương tác tài khoản:** Người dùng quản lý khóa riêng và ký giao dịch qua ví MetaMask [14], còn ứng dụng web giao tiếp với nút mạng thông qua giao thức `JSON`-`RPC`.
- **Thao tác đọc và ghi:** Các lời gọi chỉ đọc trạng thái được thực thi miễn phí qua `JsonRpcProvider`, trong khi các thao tác ghi trạng thái cần giao dịch có chữ ký qua `Web3Provider` và tiêu tốn phí mạng bằng `ETH` [2], [5].
- **Tương thích hệ sinh thái:** Nhờ tuân thủ chuẩn `EVM`, mã nguồn NFTix trên mạng cục bộ Hardhat [13] có thể chuyển đổi sang các mạng thử nghiệm hoặc mạng tương thích Ethereum.

#### 1.1.4. Smart Contract và Ngôn ngữ Solidity

Hợp đồng thông minh là chương trình tự thực thi được triển khai trên blockchain, trong đó các quy tắc nghiệp vụ được mã hóa chặt chẽ và không thể bị bỏ qua bởi giao diện người dùng. Trong NFTix, toàn bộ quy tắc phát hành, soát vé và rút doanh thu được viết bằng ngôn ngữ Solidity [4], [12].

- **Tách lớp hợp đồng nghiệp vụ:** `EventCreator` chịu trách nhiệm khởi tạo và quản lý danh sách sự kiện, còn mỗi `Event` quản lý độc lập kho vé, giá bán và dòng tiền của sự kiện đó.
- **Biên dịch sang bytecode:** Mã nguồn Solidity được biên dịch thành mã máy để `EVM` thực thi khi nhận giao dịch [4].
- **Giao diện nhị phân `ABI`:** Trình biên dịch sinh ra tệp `ABI` mô tả tên hàm, tham số và sự kiện, giúp thư viện Ethers.js ở frontend mã hóa lời gọi và giải mã dữ liệu trả về [4], [8].

### 1.2. Khái niệm Smart Contract và vòng đời giao dịch

Một giao dịch thay đổi trạng thái bắt đầu khi người dùng xác nhận yêu cầu trên ví điện tử, tạo chữ ký số và phát qua kênh `RPC` tới nút blockchain [4], [14]. Khi `EVM` thực thi hợp đồng, mọi điều kiện kiểm tra bằng `require` phải thỏa mãn; nếu không, toàn bộ thay đổi trạng thái trong lời gọi sẽ bị hoàn tác (`revert`) [4]. Trên frontend NFTix, ứng dụng ghi nhận `tx.hash` ngay khi gửi giao dịch và luôn chờ `tx.wait()` trả về biên nhận thành công trước khi cập nhật giao diện.

#### 1.2.1. Ngôn ngữ Solidity — cú pháp và đặc điểm nổi bật

Solidity là ngôn ngữ lập trình hướng hợp đồng có kiểu dữ liệu tĩnh, được thiết kế riêng cho máy ảo `EVM` [12]. Hệ thống NFTix sử dụng phiên bản biên dịch `^0.8.17` để tận dụng cơ chế kiểm tra tràn số tự động cùng các cấu trúc kiểm soát truy cập tường minh.

- **Kiểu dữ liệu định danh và trạng thái:** Hợp đồng `Event` sử dụng `uint256` cho giá vé, số lượng và mã `ticketID`; `address` và `address payable` cho chủ sự kiện và nhân viên; `bool` cho cờ trạng thái; `enum` cho vòng đời `Stages`; `mapping` cho `staff` và `isUsed` [12].
- **Vị trí lưu trữ dữ liệu:** Các tham số kiểu tham chiếu như `string` trong `createEvent` được khai báo tường minh tại `memory` để tối ưu chi phí thực thi [12].
- **Modifier và phạm vi hàm:** Các modifier `onlyOwner`, `onlyOwnerOrStaff` và `requiredStage` tái sử dụng điều kiện kiểm tra quyền; `payable` cho phép `buyTicket` nhận `ETH`, còn `view` đánh dấu hàm chỉ đọc như `getEvents` [12].

#### 1.2.2. Gas Fee — chi phí thực thi trên Ethereum

Gas là đơn vị đo lường tài nguyên tính toán và lưu trữ mà một giao dịch tiêu thụ trên `EVM`, giúp ngăn chặn vòng lặp vô hạn và phân bổ tài nguyên mạng [5]. Khoản phí giao dịch tính bằng tích của lượng gas sử dụng và đơn giá gas, tách biệt hoàn toàn với giá vé được chuyển vào hợp đồng.

- **Đơn vị tính `wei` và `ETH`:** Một `ETH` tương đương `10^18` `wei`; biến `price` trong hợp đồng lưu theo `wei` để bảo toàn độ chính xác số nguyên [5].
- **Xử lý số học chính xác ở frontend:** Giao diện chuyển đổi giá vé bằng `ethers.utils.parseEther` và `ethers.utils.formatEther`, giữ giá trị thanh toán ở dạng `BigNumber` để tránh sai số dấu phẩy động.
- **Tối ưu giao dịch không tốn gas:** Các thao tác đọc trạng thái (`ownerOf`, `isUsed`, `getEvents`) và ký `Dynamic QR` ngoài chuỗi qua `signMessage` không tạo giao dịch on-chain nên không phát sinh phí gas.

#### 1.2.3. Thư viện OpenZeppelin — chuẩn hóa và bảo mật Smart Contract

OpenZeppelin Contracts là bộ thư viện hợp đồng thông minh chuẩn mực, giúp xây dựng nhanh các chuẩn token với hành vi đã được cộng đồng kiểm chứng [7]. Trong dự án NFTix, hợp đồng `Event` kế thừa trực tiếp `ERC721` từ OpenZeppelin nhánh `4.x`.

- **Phát hành token an toàn:** Hàm `buyTicket` gọi `_safeMint` của `ERC721` để đúc vé mới và đảm bảo địa chỉ hợp đồng nhận hỗ trợ chuẩn `ERC`-721 [7].
- **Quản lý sở hữu chuẩn hóa:** Thư viện cung cấp sẵn `ownerOf`, `balanceOf`, cơ chế ủy quyền và các hàm chuyển nhượng chuẩn giúp vé tương thích với ví Web3 [6], [7].
- **Tập trung nghiệp vụ cốt lõi:** Nhờ kế thừa nền tảng `ERC721`, mã nguồn `Event` tập trung vào logic riêng của bài toán vé gồm `Stages`, phân quyền `staff`, khóa dùng một lần `isUsed` và `withdrawRevenue`.

### 1.3. NFT và Chuẩn ERC-721

Không giống các token có thể thay thế ngang giá như tiền tệ, mỗi tấm vé sự kiện mang định danh và trạng thái sử dụng riêng biệt. Chuẩn `ERC`-721 định nghĩa giao diện thống nhất cho `NFT` trên Ethereum nhằm theo dõi chính xác quyền sở hữu của từng token riêng lẻ [6].

#### 1.3.1. Fungible Token và Non-Fungible Token (NFT)

Sự khác biệt giữa token có thể thay thế (`Fungible Token`) và không thể thay thế (`NFT`) nằm ở tính đồng nhất và khả năng phân biệt từng đơn vị tài sản. Vé sự kiện đòi hỏi định danh duy nhất ở cấp độ từng token.

- **Fungible Token:** Các đơn vị cùng loại có giá trị tương đương và có thể chia nhỏ hoặc gộp chung mà không cần phân biệt từng đơn vị.
- **Non-Fungible Token (`NFT`):** Mỗi token mang một cặp định danh duy nhất gồm địa chỉ hợp đồng và `tokenId`, cho phép gắn trạng thái sử dụng riêng [6].
- **Phân biệt vé trong NFTix:** Hai vé cùng sự kiện mang `ticketID` khác nhau (`0`, `1`, ...) và trạng thái `isUsed` độc lập; vé số `0` của hai sự kiện khác nhau cũng tách biệt nhờ hai địa chỉ hợp đồng `Event` riêng.

#### 1.3.2. Chuẩn ERC-721 — cấu trúc và giao diện chuẩn

Chuẩn `ERC`-721 quy định tập hàm và sự kiện tối thiểu để mọi ví và ứng dụng có thể truy vấn chủ sở hữu và chuyển nhượng `NFT` một cách nhất quán [6]. Hợp đồng `Event` triển khai giao diện lõi của chuẩn này thông qua OpenZeppelin.

- **Giao diện cốt lõi:** Bao gồm các hàm `balanceOf`, `ownerOf`, `transferFrom`, `safeTransferFrom`, `approve`, `setApprovalForAll` cùng các sự kiện `Transfer`, `Approval` và `ApprovalForAll` [6].
- **Chiến lược liệt kê vé:** `Event` kế thừa `ERC721` lõi và sử dụng bộ đếm `totalMinted`, giúp frontend duyệt tuần tự từ `0` đến `totalMinted - 1` và đối chiếu `ownerOf` để hiển thị danh sách vé của ví.
- **Hiển thị trực quan ngoài chuỗi:** Hợp đồng tập trung lưu dữ liệu sở hữu và trạng thái check-in trên chuỗi, trong khi giao diện web đảm nhiệm việc dựng thẻ vé và ảnh bìa sự kiện.

#### 1.3.3. Ứng dụng NFT trong vé điện tử sự kiện

Khi biểu diễn vé bằng `ERC`-721, quyền sở hữu vé trở thành một dữ liệu xác thực có thể kiểm chứng trực tiếp trên chuỗi thay vì nằm trong cơ sở dữ liệu đóng của một nhà phân phối. Vòng đời của vé gắn liền với địa chỉ ví người dùng từ lúc phát hành đến lúc soát vé.

- **Phát hành minh bạch:** Khi `buyTicket` hoàn tất, một `NFT` mới được đúc thẳng vào ví người mua và phát sự kiện `CreateTicket`.
- **Chứng minh sở hữu khi vào cổng:** Chủ vé dùng ví cá nhân ký thông điệp `Dynamic QR` chứa địa chỉ sự kiện, `tokenId` và `timestamp` để chứng minh quyền sở hữu tức thời.
- **Lưu giữ kỷ niệm sau check-in:** Sau khi `useTicket` đặt `isUsed[ticketID] = true`, token `NFT` vẫn được giữ nguyên trong ví người tham dự làm kỷ vật số thay vì bị tiêu hủy (`burn`).

### 1.4. Vấn đề của Hệ thống Vé Truyền thống và Giải pháp NFT

Các hệ thống bán vé điện tử truyền thống thường phụ thuộc vào cơ sở dữ liệu tập trung và mã `QR` tĩnh, dễ phát sinh rủi ro sao chép vé hoặc thiếu minh bạch khi kiểm tra tính hợp lệ. Việc áp dụng `NFT` kết hợp cơ chế xác thực chữ ký số mang lại một mô hình kiểm soát trạng thái vé chặt chẽ và công khai hơn.

#### 1.4.1. Thực trạng: vé giả, đầu cơ nâng giá (scalping), thiếu minh bạch

Trong quy trình vé truyền thống, hình ảnh mã `QR` tĩnh có thể bị chụp lại, nhân bản hoặc bán qua nhiều kênh trung gian khiến người mua cuối không thể tự kiểm tra trước giờ diễn. Đồng thời, dữ liệu tổng cung vé và lịch sử sử dụng thường nằm khép kín trong hệ thống của bên bán.

- **Sao chép mã vé tĩnh:** Ảnh chụp màn hình mã `QR` cố định dễ bị chia sẻ cho nhiều người cùng vào cổng nếu thiếu đồng bộ tức thời giữa các thiết bị quét.
- **Thiếu minh bạch khi chuyển nhượng:** Người mua vé sang tay khó xác minh vé còn hiệu lực hay đã bị thu hồi hoặc đã từng được gửi cho người khác.
- **Khó kiểm chứng nguồn phát hành:** Người tham dự phải tin tưởng hoàn toàn vào bên phát hành tập trung thay vì tự kiểm tra tổng cung `numTickets` và số lượng đã bán `totalMinted`.

#### 1.4.2. NFT Ticketing — giải pháp chống làm giả và chống dùng lại vé

NFTix giải quyết đồng thời bài toán xác thực chủ sở hữu và bài toán chống dùng lại vé thông qua sự phối hợp giữa chữ ký ví ngoài chuỗi và hợp đồng thông minh trên chuỗi. Mọi trạng thái cốt lõi đều được ràng buộc bởi mã nguồn hợp đồng `Event`.

- **Chống giả mạo nguồn gốc:** Mỗi vé được đúc trực tiếp từ hợp đồng `Event` do `EventCreator` tạo ra, gắn liền với địa chỉ hợp đồng sự kiện duy nhất.
- **Chống sao chép ảnh chụp màn hình:** Vé xuất trình tại cổng sử dụng `Dynamic QR` có chữ ký số `EIP`-191 [14] của chủ ví hiện tại và giới hạn thời gian sống `QR_TTL_MS` là `30000` ms.
- **Khóa dùng một lần trên chuỗi:** Chỉ ví `owner` hoặc địa chỉ được cấp quyền `staff` mới có thể gọi `useTicket` ở giai đoạn `CheckinOpen`, chuyển `isUsed[ticketID]` sang `true` một lần duy nhất.

#### 1.4.3. Các hệ thống NFT Ticketing đã triển khai thực tế trên thế giới

Nhiều nền tảng bán vé lớn và dự án Web3 trên thế giới đã ứng dụng `NFT` vào quy trình phân phối và xác thực vé sự kiện với các kiến trúc tiếp cận đa dạng. Hai mô hình tiêu biểu dưới đây giúp định vị rõ hướng thiết kế của NFTix.

- **Ticketmaster Token-Gated Sales (2023):** Ticketmaster triển khai cơ chế xác minh quyền sở hữu `NFT` để mở quyền truy cập ưu tiên cho các đợt mở bán vé, tiêu biểu như cộng đồng người hâm mộ Deathbats của ban nhạc Avenged Sevenfold [10].
- **GET Protocol (Digital Twin):** GET Protocol cung cấp hạ tầng `API` cho các đơn vị bán vé truyền thống tạo bản sao song sinh dạng `NFT` tương ứng với vé phát hành và theo dõi vòng đời minh bạch trên NFT Ticket Explorer [11].
- **Định vị của NFTix:** Khác với mô hình cổng truy cập hay song sinh qua `API` trung gian, NFTix đúc trực tiếp vé `ERC`-721 từ hợp đồng sự kiện và thực hiện soát vé bằng `Dynamic QR` ký trực tiếp từ ví người dùng.

### 1.5. Kiến trúc Hybrid On-chain / Off-chain

Kiến trúc Hybrid On-chain / Off-chain phân tách rạch ròi giữa dữ liệu cần đồng thuận bất biến trên blockchain và các tác vụ tương tác tốc độ cao trên trình duyệt. NFTix vận hành không cần máy chủ nghiệp vụ tập trung; frontend React làm việc trực tiếp với ví MetaMask và nút `RPC`.

#### 1.5.1. Khái niệm và lý do phân tầng kiến trúc

Việc đưa mọi thao tác giao diện hoặc làm mới mã `QR` lên blockchain sẽ tạo ra chi phí gas không cần thiết và độ trễ chờ xác nhận khối. Ngược lại, nếu lưu trạng thái đã dùng ở bộ nhớ cục bộ trình duyệt, nhiều cổng soát vé sẽ không thể đồng bộ tức thời.

- **Cân bằng bảo mật và tốc độ:** Các thao tác chuyển giá trị và chốt trạng thái sử dụng vé được bảo vệ on-chain, còn tạo và kiểm tra `Dynamic QR` diễn ra tức thời off-chain.
- **Loại bỏ chi phí làm mới mã:** Chủ vé có thể tạo lại `Dynamic QR` mới mỗi 30 giây mà không phải trả phí giao dịch blockchain.
- **Đồng bộ đa cổng soát vé:** Nhờ trạng thái `isUsed` lưu tập trung trên hợp đồng `Event`, mọi thiết bị tại các cổng vào đều đọc cùng một nguồn sự thật.

#### 1.5.2. Tầng dữ liệu On-chain: sở hữu NFT, giá vé, trạng thái sử dụng (isUsed)

Tầng On-chain đảm nhiệm vai trò nguồn chân lý cuối cùng cho mọi tài sản và quyền hạn trong sự kiện. Dữ liệu chỉ thay đổi thông qua các hàm ghi có điều kiện kiểm soát chặt chẽ trên `EventCreator` và `Event`.

- **Thông số cố định của sự kiện:** `price`, `numTickets` và `owner` được thiết lập ngay trong `constructor` của `Event` khi được `EventCreator` tạo mới.
- **Bộ đếm và sở hữu `NFT`:** `numTicketsLeft` và `totalMinted` kiểm soát nguồn cung theo thời gian thực, trong khi ánh xạ sở hữu do chuẩn `ERC721` quản lý.
- **Kiểm soát vận hành và doanh thu:** `stage`, `staff[address]` được cập nhật bởi `onlyOwner`, `isUsed[ticketID]` chuyển từ `false` sang `true` qua `useTicket`, còn `address(this).balance` lưu giữ doanh thu cho tới khi `withdrawRevenue` được gọi.

#### 1.5.3. Tầng dữ liệu Off-chain: trải nghiệm người dùng (UX), Dynamic QR, xác thực chữ ký số

Tầng Off-chain nằm tại ứng dụng React và thư viện `ticketQr.js`, chịu trách nhiệm hiển thị giao diện, điều khiển camera và xác thực chữ ký số trước khi gửi giao dịch on-chain. Sự phân tách này giúp loại bỏ các yêu cầu rác trước khi chạm tới hợp đồng.

- **Ký và khôi phục chữ ký số:** Hàm `signMessage` [8], [14] trên ví chủ vé ký thông điệp `contractAddress:tokenId:timestamp`; tại cổng, `verifyMessage` [9] khôi phục địa chỉ người ký để đối chiếu với `ownerOf`.
- **Kiểm soát thời hạn `QR_TTL_MS`:** Mốc `timestamp` trong `Dynamic QR` sử dụng `Date.now()` theo đơn vị mili giây và được kiểm tra ngưỡng `< 30000` ms qua `assertQrFresh` (phân biệt với `block.timestamp` tính bằng giây trong log `TicketUsed`).
- **Quản lý trạng thái phiên làm việc:** Tầng frontend điều phối các tab chức năng, giỏ chờ `pendingPurchase`, trạng thái `txBeingSent` và hộp thoại `TxSuccessModal`.

## CHƯƠNG 2. PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG

Chương này chuyển hóa mục tiêu của hệ thống NFTix thành tập yêu cầu chức năng, phi chức năng, kiến trúc tổng thể, thiết kế hợp đồng thông minh, luồng nghiệp vụ và giao diện người dùng. Mọi mô hình phân tích đều bám sát cấu trúc thực tế của `EventCreator`, `Event` và các thành phần giao diện trong mã nguồn.

### 2.1. Khảo sát và Xác định Yêu cầu

Hệ thống phục vụ ba nhóm tác nhân chính gồm Khách / Người mua vé, Ban tổ chức sự kiện và Nhân viên soát vé, sử dụng địa chỉ ví Ethereum làm định danh kỹ thuật. Người dùng chưa kết nối ví vẫn có thể duyệt danh sách sự kiện đang mở bán, trong khi mọi thao tác giao dịch và ký số đều yêu cầu ví MetaMask [14].

#### 2.1.1. Yêu cầu chức năng (Functional Requirements: UC01 – UC10)

Mười ca sử dụng cốt lõi (`UC01`–`UC10`) bao quát toàn bộ vòng đời từ kết nối ví, mua vé, sinh `Dynamic QR`, soát vé tại cổng đến quản trị sự kiện và rút doanh thu. Các điều kiện kiểm soát quyền và trạng thái ghi dữ liệu được cưỡng chế trực tiếp tại smart contract, đồng bộ với lớp điều hướng trên giao diện.

**Bảng 2.1. Yêu cầu chức năng và ánh xạ ca sử dụng**

| Mã | Tác nhân / Chức năng | Điều kiện và kết quả chính |
| --- | --- | --- |
| `UC01` | Mọi người dùng – Kết nối ví | Kết nối ví MetaMask và tự động chuyển hoặc thêm đúng mạng Hardhat local `chainId` `31337` (`0x7a69`). |
| `UC02` | Khách / Người mua – Xem sự kiện | Đọc danh sách từ `EventCreator.getEvents`; màn hình `BuyTickets` hiển thị các sự kiện ở giai đoạn `Active`. |
| `UC03` | Người mua – Thanh toán và mint vé | Chọn sự kiện đưa vào `pendingPurchase`, xác nhận tại `MyTickets`; gọi `buyTicket` với đúng `price` và nhận `NFT` sau `tx.wait()`. |
| `UC04` | Người mua – Xem vé sở hữu | Lọc các token từ `0` đến `totalMinted - 1` có `ownerOf` khớp ví hiện tại; hiển thị `ticketID` và trạng thái `isUsed`. |
| `UC05` | Chủ vé – Tạo / làm mới `Dynamic QR` | Vé chưa sử dụng và ví khớp `ownerOf`; gọi `signMessage` tạo payload `Dynamic QR` có hiệu lực `QR_TTL_MS` (`30000` ms). |
| `UC06` | Owner / Staff – Soát vé tại cổng | Quét camera hoặc dán chuỗi `Dynamic QR` tại `EntryGate`; xác thực 4 lớp ở `CheckinOpen` và gọi `useTicket` thành công một lần. |
| `UC07` | Người gửi giao dịch – Xem kết quả | Hiển thị `TxSuccessModal` kèm `Token #ticketID` (khi có) và `TxHash` sau khi nhận receipt, hỗ trợ sao chép nhanh `TxHash`. |
| `UC08` | Ban tổ chức – Tạo sự kiện mới | Nhập tên, ký hiệu, tổng số vé và giá vé (`ETH`) tại `CreateEvent`; gọi `EventCreator.createEvent` sinh `Event` độc lập. |
| `UC09` | Owner – Quản trị `stage` và `staff` | Chuyển đổi `Stages` qua `setStage` và cấp quyền nhân viên soát vé qua `setStaff` trên `MyEvents` (contract hỗ trợ cả cấp và thu hồi). |
| `UC10` | Owner – Rút doanh thu sự kiện | Chỉ `owner` khi `address(this).balance > 0`; gọi `withdrawRevenue` chuyển toàn bộ số dư về ví ban tổ chức. |

#### 2.1.2. Yêu cầu phi chức năng (Non-functional Requirements)

Bên cạnh đầy đủ tính năng nghiệp vụ, hệ thống được thiết kế để đảm bảo tính toàn vẹn dữ liệu trên chuỗi, phản hồi minh bạch với các giao dịch bất đồng bộ và trải nghiệm sử dụng thuận tiện. Bảng 2.2 tổng hợp các tiêu chí phi chức năng và phương pháp kiểm chứng tương ứng trong dự án.

**Bảng 2.2. Yêu cầu phi chức năng và phương pháp đánh giá**

| Yêu cầu | Tiêu chí kỹ thuật | Phương pháp kiểm chứng |
| --- | --- | --- |
| Tính đúng đắn | Không phát hành vượt `numTickets`; không cho phép xác nhận sử dụng lại vé đã đặt `isUsed = true`. | Kiểm thử đơn vị smart contract trong `test/Event.js` bằng Hardhat và Chai. |
| Kiểm soát quyền hạn | Quản trị `stage`, `staff` và `withdrawRevenue` chỉ dành cho `owner`; `useTicket` chỉ mở cho `owner` hoặc `staff`. | Kiểm thử phân quyền trong `test/Event.js` và hàm `verifyTicketQr`. |
| Tính toàn vẹn `Dynamic QR` | Từ chối payload bị chỉnh sửa, sai sự kiện, sai chủ sở hữu hoặc quá thời hạn `30000` ms. | Kiểm thử `ticketQr.test.js` với chữ ký thật từ Ethers.js qua `signMessage` và `verifyMessage`. |
| Minh bạch giao dịch | Chỉ hiển thị kết quả thành công sau `tx.wait()` và giữ lại `TxHash` để đối chiếu. | Kiểm thử component `EntryGate.test.js` và `TxSuccessModal` trong kịch bản `IT01`–`IT07`. |
| Khả dụng tại cổng | Giải phóng camera sạch sẽ khi đóng `QrScanner` và cung cấp ô dán chuỗi `Dynamic QR` dự phòng. | Kiểm thử `QrScanner.test.js` và kịch bản quét/dán thực tế `IT03`–`IT04`. |
| Khả năng tái lập | Quản lý phụ thuộc bằng lockfile cùng quy trình biên dịch, triển khai và kiểm thử chuẩn hóa. | Thực thi `npx hardhat compile`, `npx hardhat test` và `npm test` ổn định trên môi trường cài đặt. |
| Khả năng bảo trì | Tách biệt rõ logic on-chain (`Event.sol`), tiện ích QR dùng chung (`ticketQr.js`) và từng tab UI. | Rà soát cấu trúc module trong `contracts/` và `frontend/src/`. |

### 2.2. Thiết kế Kiến trúc Hệ thống

Kiến trúc NFTix kết nối trực tiếp ứng dụng React ở trình duyệt với nút Ethereum cục bộ thông qua Ethers.js và ví MetaMask mà không cần tầng máy chủ trung gian. Toàn bộ quy ước cấu trúc dữ liệu `Dynamic QR` được đặt trong `ticketQr.js` để cả ví người dùng lẫn cổng soát vé cùng sử dụng một chuẩn duy nhất.

#### 2.2.1. Sơ đồ kiến trúc tổng thể Hybrid On-chain / Off-chain

Hình 2.1 minh họa hai vùng xử lý chính cùng luồng kết nối giữa các thành phần trong hệ thống. Khi chưa kết nối ví, `Dapp` khởi tạo `JsonRpcProvider` trỏ tới `LOCAL_RPC_URL` (`http://127.0.0.1:8545`) để đọc sự kiện; khi đã kết nối ví, `Web3Provider` và `getSigner(0)` đảm nhiệm việc ký thông điệp và gửi giao dịch tới `EventCreator` và từng `Event`.

- **Tầng trình duyệt (Off-chain):** Gồm giao diện React (`Dapp`, `BuyTickets`, `MyTickets`, `EntryGate`, `CreateEvent`, `MyEvents`), bộ tạo/xác thực `ticketQr.js` và kết nối ví MetaMask.
- **Kênh giao tiếp Web3:** Sử dụng Ethers.js v5 kết hợp `ABI` và `contract-address.json` để mã hóa lời gọi đọc qua `JsonRpcProvider` và giao dịch ghi qua `Web3Provider`.
- **Tầng hợp đồng thông minh (On-chain):** Triển khai trên `EVM` với `EventCreator` làm điểm khởi tạo trung tâm và mỗi `Event` lưu trữ tách biệt trạng thái vé và số dư `ETH`.

> **[Hình minh họa – `image1.png`]**
>
> *Hình 2.1. Kiến trúc Hybrid On-chain / Off-chain của NFTix*

#### 2.2.2. Sơ đồ Use Case tổng quan

Hình 2.2 mô hình hóa ranh giới tương tác giữa ba nhóm tác nhân và mười ca sử dụng `UC01`–`UC10`. Ban tổ chức có toàn quyền quản trị sự kiện đồng thời có thể tự thực hiện soát vé tại cổng nhờ modifier `onlyOwnerOrStaff`, trong khi nhân viên chỉ cần được cấp quyền `staff` mà không cần sở hữu vé `NFT`.

- **Khách / Người mua vé:** Thực hiện `UC01` (kết nối ví), `UC02` (khám phá sự kiện `Active`), `UC03` (mua và nhận `NFT`), `UC04` (quản lý vé sở hữu) và `UC05` (tạo `Dynamic QR`).
- **Nhân viên soát vé (`staff`):** Thực hiện `UC01` và `UC06` (quét hoặc dán `Dynamic QR`, xác thực 4 lớp và gọi `useTicket`).
- **Ban tổ chức (`owner`):** Bao gồm quyền của người dùng và nhân viên, bổ sung `UC08` (tạo sự kiện), `UC09` (quản trị `stage`, `staff`) và `UC10` (rút doanh thu), cùng `UC07` (xem biên nhận `TxSuccessModal`) cho mọi giao dịch ghi.

> **[Hình minh họa – `image2.png`]**
>
> *Hình 2.2. Sơ đồ tác nhân và nhóm ca sử dụng*

#### 2.2.3. Mô hình Factory Pattern: EventCreator và Event

NFTix áp dụng mẫu thiết kế Factory Pattern thông qua hàm `EventCreator.createEvent` để mỗi sự kiện được triển khai thành một hợp đồng `Event` độc lập. Cách tổ chức này giúp cô lập hoàn toàn dữ liệu vé, cấu hình giai đoạn và doanh thu giữa các nhà tổ chức khác nhau.

- **Cô lập tài sản và dòng tiền:** Mỗi hợp đồng `Event` sở hữu `owner`, `price`, `numTickets`, `stage`, `staff` và số dư `address(this).balance` riêng biệt, tránh rủi ro xung đột quỹ giữa nhiều sự kiện.
- **Khởi tạo và đăng ký tự động:** Khi `createEvent` thực thi, hợp đồng mới gán `msg.sender` làm `owner`, lưu địa chỉ vào mảng `events` và phát sự kiện `CreateEvent(msg.sender, address(e))`.
- **Truy vấn tập trung:** Giao diện web chỉ cần lưu một địa chỉ `EventCreator` trong `contract-address.json` và gọi `getEvents()` để nạp toàn bộ danh sách sự kiện trên hệ thống.

### 2.3. Thiết kế Smart Contract

Phần thiết kế hợp đồng thông minh tập trung vào sự tối giản, rõ ràng và an toàn cho ba nhóm nghiệp vụ cốt lõi: khởi tạo sự kiện, mua vé `NFT` và soát vé một lần. Bảng 2.3 trình bày từ điển dữ liệu của hợp đồng `Event`, còn Bảng 2.4 đặc tả đầy đủ các hàm thay đổi trạng thái.

**Bảng 2.3. Từ điển dữ liệu hợp đồng Event**

| Dữ liệu | Kiểu / Đơn vị | Ý nghĩa |
| --- | --- | --- |
| `owner` | `address payable` | Địa chỉ ví ban tổ chức, được gán cố định khi khởi tạo `Event`. |
| `price` | `uint256` / `wei` | Giá vé cố định bắt buộc phải gửi kèm qua `msg.value` khi gọi `buyTicket`. |
| `numTickets` | `uint256` | Tổng số lượng vé tối đa được phép phát hành cho sự kiện. |
| `numTicketsLeft` | `uint256` | Số lượng vé còn lại có thể mua tại thời điểm hiện tại. |
| `totalMinted` | `uint256` | Tổng số vé đã mint thành công; đồng thời là `ticketID` kế tiếp sẽ cấp. |
| `stage` | `Stages` (`0`–`3`) | Giai đoạn hiện tại của sự kiện: `Prep`, `Active`, `CheckinOpen`, `Closed`. |
| `staff[address]` | `mapping(address => bool)` | Đánh dấu các địa chỉ ví được ban tổ chức ủy quyền soát vé. |
| `isUsed[ticketID]` | `mapping(uint256 => bool)` | Cờ ghi nhận vé đã được check-in qua `useTicket` hay chưa. |
| `ownerOf(ticketID)` | `address` (`ERC721`) | Hàm chuẩn `ERC721` trả về địa chỉ chủ sở hữu hiện tại của `NFT`. |
| `address(this).balance` | `uint256` / `wei` | Số dư `ETH` hiện đang được hợp đồng giữ trước khi `owner` rút doanh thu. |

#### 2.3.1. Sơ đồ lớp (Class Diagram) Smart Contract

Hình 2.3 biểu diễn cấu trúc lớp và quan hệ giữa `ERC721`, `EventCreator` và `Event` trong `contracts/Event.sol`. Cần phân biệt rõ giữa `owner` của hợp đồng `Event` (ban tổ chức sự kiện) với giá trị trả về từ `ownerOf(ticketID)` (người đang nắm giữ tấm vé `NFT` cụ thể).

- **Quan hệ kế thừa:** `Event` kế thừa `ERC721` của OpenZeppelin để có sẵn chuẩn quản lý token `NFT` và hàm `_safeMint`.
- **Quan hệ phụ thuộc và sở hữu:** `EventCreator` khởi tạo các thực thể `Event` qua `createEvent` và lưu tham chiếu trong mảng `Event[] public events`.
- **Kiểm soát quyền tùy biến:** Thay vì kế thừa `Ownable`, `Event` cài đặt các modifier `onlyOwner`, `onlyOwnerOrStaff` và `requiredStage` để kiểm soát trực tiếp từng hàm nghiệp vụ.

> **[Hình minh họa – `image3.png`]**
>
> *Hình 2.3. Sơ đồ lớp và quan hệ giữa các smart contract*

#### 2.3.2. Thiết kế hợp đồng quản lý EventCreator

`EventCreator` đóng vai trò cổng đăng ký và tra cứu toàn bộ sự kiện được phát hành trên nền tảng. Mọi hợp đồng `Event` con đều được tạo thông qua giao dịch gọi tới `createEvent`.

- **Lưu trữ công khai:** Mảng `Event[] public events` cho phép truy cập từng phần tử theo chỉ số hoặc lấy toàn bộ danh sách qua hàm `getEvents()` khai báo `external view`.
- **Hàm `createEvent`:** Nhận bốn tham số `_numTickets`, `_price`, `_eventName`, `_eventSymbol`, khởi tạo `new Event(msg.sender, ...)` và đẩy vào mảng `events`.
- **Phát log `CreateEvent`:** Sau khi triển khai thành công hợp đồng con, `createEvent` phát sự kiện `CreateEvent(msg.sender, address(e))` để ứng dụng client thu thập địa chỉ sự kiện mới từ biên nhận giao dịch.

#### 2.3.3. Thiết kế hợp đồng sự kiện Event kế thừa chuẩn ERC721

Hợp đồng `Event` quản lý toàn bộ vòng đời vé của một sự kiện đơn lẻ từ khi mở bán đến khi rút doanh thu. Các điều kiện biên được kiểm tra ngay đầu mỗi hàm nhằm bảo đảm tính nhất quán trạng thái.

- **Khởi tạo (`constructor`):** Kiểm tra `_owner != address(0)` và `_numTickets > 0`, thiết lập `numTicketsLeft = _numTickets`, lưu `price` theo `wei` (hỗ trợ cả vé miễn phí `0` `ETH` lẫn vé có phí) và đặt `stage = Stages.Prep`.
- **Mua vé (`buyTicket`):** Chỉ thực thi tại `Stages.Active`, kiểm tra `numTicketsLeft > 0` và `msg.value == price`, tăng `totalMinted`, giảm `numTicketsLeft`, gọi `_safeMint(msg.sender, ticketID)` và phát `CreateTicket`.
- **Soát vé (`useTicket`) và quản trị:** `useTicket` chỉ chạy tại `Stages.CheckinOpen` dưới quyền `onlyOwnerOrStaff`, kiểm tra `_exists(ticketID)` và `!isUsed[ticketID]`, đặt `isUsed[ticketID] = true` và phát `TicketUsed` mà không đốt `NFT`; các hàm `setStage`, `setStaff`, `withdrawRevenue` được bảo vệ bởi `onlyOwner`.

**Bảng 2.4. Đặc tả các hàm ghi trạng thái**

| Hàm | Tiền điều kiện (`require` / `modifier`) | Hậu điều kiện và Event Log |
| --- | --- | --- |
| `createEvent(...)` | `_owner != address(0)`; `_numTickets > 0` tại constructor `Event`. | Tạo `Event` mới, thêm vào `events`; phát `CreateEvent`. |
| `buyTicket()` | `stage == Stages.Active`; `numTicketsLeft > 0`; `msg.value == price`. | Tăng `totalMinted`, giảm `numTicketsLeft`, mint `ticketID`; phát `CreateTicket`. |
| `useTicket(ticketID)` | `onlyOwnerOrStaff`; `stage == Stages.CheckinOpen`; `_exists(ticketID)`; `!isUsed[ticketID]`. | Đặt `isUsed[ticketID] = true`, giữ nguyên `NFT`; phát `TicketUsed`. |
| `setStage(_stage)` | `onlyOwner`; `_stage` thuộc `Stages` (`0`–`3`). | Cập nhật `stage = _stage`; phát `StageChanged`. |
| `setStaff(_staff, _status)` | `onlyOwner`; `_staff != address(0)`. | Gán `staff[_staff] = _status`; phát `StaffUpdated`. |
| `withdrawRevenue()` | `onlyOwner`; `address(this).balance > 0`; chuyển `ETH` thành công. | Chuyển toàn bộ `amount` về `owner` qua `owner.call`; phát `OwnerWithdrawMoney`. |

#### 2.3.4. Vòng đời sự kiện theo giai đoạn (Prep, Active, CheckinOpen, Closed)

Hợp đồng `Event` mô hình hóa trạng thái vận hành qua kiểu liệt kê `Stages` gồm bốn giá trị: `Prep` (`0`), `Active` (`1`), `CheckinOpen` (`2`) và `Closed` (`3`). Quy trình vận hành chuẩn đi tuần tự từ khâu chuẩn bị, mở bán vé, mở cổng soát vé đến khi đóng sự kiện như minh họa ở Hình 2.4.

- **`Prep` (`0`):** Trạng thái mặc định sau khi tạo sự kiện để ban tổ chức kiểm tra cấu hình và cấp quyền `staff`; giao dịch `buyTicket` và `useTicket` đều bị khóa.
- **`Active` (`1`):** Mở cổng bán vé cho phép người mua gọi `buyTicket` thanh toán và nhận `NFT`; giao diện `BuyTickets` chỉ hiển thị các sự kiện ở giai đoạn này.
- **`CheckinOpen` (`2`) và `Closed` (`3`):** `CheckinOpen` khóa bán vé mới và mở hàm `useTicket` tại `EntryGate`; `Closed` khóa cả mua vé lẫn soát vé, đồng thời `setStage` vẫn cho phép `owner` chủ động điều chỉnh lại giai đoạn khi cần vận hành linh hoạt.

> **[Hình minh họa – `image4.png`]**
>
> *Hình 2.4. Quy trình vòng đời giai đoạn sự kiện*

### 2.4. Thiết kế Luồng Nghiệp vụ Chính

Ba luồng nghiệp vụ trọng tâm của NFTix gồm mua vé, tạo `Dynamic QR` và soát vé tại cổng được thiết kế phối hợp chặt chẽ giữa các tab giao diện và hợp đồng thông minh. Hệ thống xử lý đầy đủ cả trạng thái chờ xác nhận giao dịch, người dùng hủy yêu cầu trên ví và phản hồi lỗi từ nút `RPC`.

#### 2.4.1. Luồng nghiệp vụ chuẩn 5 bước (Kết nối ví – Mint vé – Sinh Dynamic QR – Soát vé – Pop-up TxHash)

Trải nghiệm toàn trình của một người tham dự và nhân viên soát vé đi qua năm bước liên hoàn từ khám phá sự kiện đến khi xác nhận vào cổng thành công trên chuỗi.

- **Bước 1 – Kết nối ví và chọn sự kiện:** Người dùng duyệt danh sách sự kiện ở giai đoạn `Active` trên `BuyTickets`, nhấn chọn mua và kết nối ví MetaMask đúng mạng `31337`.
- **Bước 2 – Thanh toán và mint vé `NFT`:** Thông tin sự kiện được giữ tạm trong `pendingPurchase` tại `MyTickets`; người dùng xác nhận thanh toán, frontend gọi `buyTicket` với đúng giá `price` và chờ `tx.wait()`.
- **Bước 3 – Sinh `Dynamic QR` định danh:** Chủ vé chọn vé chưa dùng trong `MyTickets`, ký thông điệp bằng `signMessage` để tạo `Dynamic QR` có hiệu lực dưới 30 giây.
- **Bước 4 – Quét mã và soát vé tại cổng:** Khi sự kiện chuyển sang `CheckinOpen`, `owner` hoặc `staff` dùng `EntryGate` quét hoặc dán mã QR, vượt qua 4 lớp xác thực và gửi giao dịch `useTicket`.
- **Bước 5 – Hiển thị biên nhận `TxSuccessModal`:** Ngay sau khi receipt giao dịch trả về thành công, `TxSuccessModal` hiển thị kết quả kèm `Token #ticketID` và `TxHash` để đối chiếu hoặc sao chép, đồng thời tải lại dữ liệu mới nhất.

#### 2.4.2. Sơ đồ tuần tự (Sequence Diagram) luồng mua vé

Hình 2.5 mô tả tương tác tuần tự giữa người mua, giao diện `BuyTickets` / `MyTickets`, ví MetaMask và hợp đồng `Event` trong luồng mua vé. Khi giao dịch `buyTicket` được xác nhận thành công qua `tx.wait()`, hệ thống mở hộp thoại `TxSuccessModal` hiển thị `Token #ticketID` và `TxHash` của giao dịch vừa mint.

- **Trạng thái chờ `pendingPurchase`:** Việc chọn vé ở `BuyTickets` chỉ lưu lựa chọn trên giao diện để người dùng rà soát trước khi ký giao dịch, không khóa chỗ trước trên chuỗi.
- **Thực thi nguyên tử trên `Event`:** Khi người mua xác nhận trên MetaMask, `buyTicket` kiểm tra `Stages.Active`, `numTicketsLeft > 0` và `msg.value == price`; nếu hợp lệ sẽ giảm `numTicketsLeft`, tăng `totalMinted` và mint `NFT` cho người gọi.
- **Phản hồi biên nhận qua `TxSuccessModal`:** Sau khi `tx.wait()` hoàn tất, giao diện đọc `ticketID` từ log `CreateTicket` và hiển thị `TxSuccessModal` với `Token #ticketID` cùng `TxHash` để người mua lưu trữ hoặc kiểm chứng.

> **[Hình minh họa – `image5.png / image6.svg`]**
>
> *Hình 2.5. Sơ đồ tuần tự luồng mua vé*

#### 2.4.3. Sơ đồ tuần tự luồng soát vé và cơ chế xác thực 4 lớp

Hình 2.6 thể hiện cơ chế xác thực 4 lớp phân tầng từ trình duyệt đến hợp đồng thông minh nhằm loại bỏ vé giả, vé hết hạn hoặc vé đã dùng trước khi phát sinh giao dịch on-chain. Sau khi hoàn tất các lời gọi đọc `RPC`, `EntryGate` còn kiểm tra lại thời hạn `assertQrFresh` và trạng thái ví hiện tại để đảm bảo thao tác gửi giao dịch luôn chính xác.

- **Lớp 1 – Định dạng và thời hạn `Dynamic QR`:** `parseTicketQr` kiểm tra độ dài tối đa `4096` ký tự, cấu trúc `JSON` object, địa chỉ hợp lệ, `tokenId` nguyên không âm, chữ ký hex 65 byte, khớp địa chỉ sự kiện và `now - timestamp < 30000`.
- **Lớp 2 – Khôi phục chữ ký `EIP`-191:** `verifyMessage` tái tạo thông điệp `contractAddress:tokenId:timestamp` và khôi phục chính xác địa chỉ ví đã ký payload [9], [14].
- **Lớp 3 – Đối chiếu trạng thái on-chain:** `verifyTicketQr` gọi song song `ownerOf`, `isUsed`, `stage`, `owner` và `staff(selectedAddress)` để bảo đảm người ký là chủ vé hiện tại, vé chưa dùng, sự kiện đang ở `CheckinOpen` và ví cổng có quyền soát vé.
- **Lớp 4 – Chốt sử dụng bất biến trên chuỗi:** Sau khi vượt qua kiểm tra `assertQrFresh` lần cuối và xác nhận không đổi ví, `EntryGate` gọi `useTicket(tokenId)` để hợp đồng kiểm tra lại `onlyOwnerOrStaff`, `CheckinOpen`, `_exists` và `!isUsed`, sau đó ghi `isUsed[tokenId] = true`.

> **[Hình minh họa – `image7.png / image8.svg`]**
>
> *Hình 2.6. Sơ đồ tuần tự luồng soát vé và bốn lớp kiểm tra*

### 2.5. Thiết kế Giao diện Người dùng (UI/UX)

Giao diện NFTix được thiết kế theo phong cách Web3 tối giản, độ tương phản cao và phản hồi tức thì cho các trạng thái chờ ví, chờ xác nhận khối và lỗi `RPC`. Toàn bộ chức năng được tổ chức thành bốn tab điều hướng trên thanh tiêu đề cố định.

#### 2.5.1. Hệ thống thiết kế giao diện (Design System) theo phong cách Web3 Dark

Hệ thống token giao diện được định nghĩa tập trung trong `frontend/src/theme.js` (`TOKENS`) dựa trên bảng màu OpenSea Dark để tạo sự nhất quán trên toàn bộ ứng dụng. Riêng khung hiển thị mã `Dynamic QR` được đặt trên nền trắng để tối ưu khả năng nhận diện của camera quét.

- **Bảng màu chủ đạo:** Sử dụng nền chính `#000000`, bề mặt thẻ `#0c0c0c`, ô nhập liệu `#141414`, viền `#202020`, màu nhấn chính `#83c3ff` (hover `#a2d3ff`), trạng thái thành công `#10B981` và cảnh báo lỗi `#F43F5E`.
- **Kiểu chữ (`Typography`):** Dùng `Inter` cho nội dung giao diện và `JetBrains Mono` cho địa chỉ ví, số dư `ETH`, `Token #ticketID` và `TxHash`.
- **Hình khối và chuyển động:** Các thẻ nội dung bo góc `16px`, nút bấm và ô nhập liệu bo góc `12px`, nhãn trạng thái dạng pill `9999px` cùng hiệu ứng chuyển động mượt `250ms`.

#### 2.5.2. Thiết kế wireframe bốn màn hình chính

Hình 2.7 trình bày bố cục wireframe của bốn khu vực giao diện tương ứng với cấu trúc component trong `frontend/src/components/tabs/`. Mỗi khu vực đều thiết kế sẵn trạng thái trống, trạng thái nhắc kết nối ví và vùng hiển thị thông báo giao dịch rõ ràng.

- **Khám phá sự kiện (`BuyTickets`):** Trình bày lưới thẻ sự kiện ở giai đoạn `Active` kèm giá `ETH`, số vé còn lại và nút chọn mua.
- **Vé của tôi (`MyTickets` & `TicketQrModal`):** Tách khu vực thanh toán vé chờ `pendingPurchase` với danh sách `NFT` đang sở hữu và modal `Dynamic QR` có đồng hồ đếm ngược 30 giây.
- **Soát vé (`EntryGate` & `QrScanner`):** Tích hợp bộ chọn sự kiện `CheckinOpen`, khung camera quét trực tiếp và ô dán payload dự phòng.
- **Ban tổ chức (`CreateEvent` & `MyEvents`):** Kết hợp biểu mẫu khởi tạo sự kiện mới với bảng quản trị giai đoạn `Stages`, cấp quyền `staff` và rút doanh thu `withdrawRevenue`.

> **[Hình minh họa – `image9.png`]**
>
> *Hình 2.7. Wireframe bốn khu vực giao diện chính*

#### 2.5.3. Thiết kế chuẩn dữ liệu Payload cho Dynamic QR

Chuỗi dữ liệu nhúng trong `Dynamic QR` được chuẩn hóa dưới dạng `JSON` gọn nhẹ gồm `contractAddress`, `tokenId`, `timestamp` và `signature` mà không chứa bất kỳ khóa bí mật nào. Quy tắc tạo và xác thực payload được đặc tả chi tiết trong Bảng 2.5 và cài đặt thống nhất tại `frontend/src/utils/ticketQr.js`.

- **Cấu trúc thông điệp ký:** Hàm `ticketQrMessage` ghép chính xác ba trường theo định dạng `contractAddress:tokenId:timestamp`, giữ nguyên kiểu chữ hoa/thường (`casing`) của địa chỉ khi ký và khôi phục.
- **Thời hạn hiệu lực `QR_TTL_MS`:** Hằng số `QR_TTL_MS` được ấn định là `30000` ms (`30` giây); `assertQrFresh` yêu cầu `timestamp` là số nguyên an toàn dương, không lớn hơn đồng hồ hiện tại và thỏa mãn `0 <= now - timestamp < 30000`.
- **Đối chiếu địa chỉ sau xác minh:** Sau khi `verifyMessage` khôi phục địa chỉ người ký từ chữ ký 65 byte, hệ thống chuẩn hóa chữ thường để so sánh khớp với `ownerOf(tokenId)`.

**Bảng 2.5. Đặc tả payload Dynamic QR**

| Trường / Quy tắc | Kiểu dữ liệu | Ràng buộc trong mã nguồn (`ticketQr.js`) |
| --- | --- | --- |
| `contractAddress` | `string` | Địa chỉ `EVM` hợp lệ qua `ethers.utils.isAddress`; khớp địa chỉ `Event` đang chọn tại `EntryGate`. |
| `tokenId` | `number` | Số nguyên an toàn không âm (`Number.isSafeInteger(tokenId) && tokenId >= 0`); tồn tại trên hợp đồng. |
| `timestamp` | `number` (ms) | Số nguyên an toàn dương theo `Date.now()`; không ở tương lai và `now - timestamp < 30000` (`QR_TTL_MS`). |
| `signature` | `string` | Chuỗi chữ ký `0x` + 130 ký tự hex (`/^[0-9a-fA-F]{130}$/`); `verifyMessage` khớp `ownerOf(tokenId)`. |
| Thông điệp ký | `string` | Mẫu `contractAddress:tokenId:timestamp`, bảo toàn nguyên vẹn casing địa chỉ khi ký. |
| Kích thước đầu vào | `string` | Chuỗi `JSON` tối đa `4096` ký tự, phải giải mã thành object hợp lệ (không phải mảng). |
| Điều kiện check-in | `address` / `Stages` | Ví tại `EntryGate` là `owner` hoặc `staff` và `stage == 2` (`Stages.CheckinOpen`). |

## CHƯƠNG 3. CÀI ĐẶT VÀ TRIỂN KHAI

### 3.1. Môi trường và Công cụ Phát triển

Hệ thống NFTix được xây dựng trên nền tảng Node.js, sử dụng Hardhat cho tầng hợp đồng thông minh và React 18 kết hợp Chakra UI cho giao diện web. Môi trường vận hành cục bộ sử dụng Hardhat Network tại địa chỉ RPC `http://127.0.0.1:8545` (Chain ID `31337` hay `0x7a69`) cùng ví MetaMask trên trình duyệt ở ngữ cảnh an toàn (`localhost` hoặc HTTPS) để hỗ trợ ký số và truy cập camera.

- **Tầng Smart Contract:** Sử dụng trình biên dịch Solidity `0.8.17` (`pragma solidity ^0.8.17`), bộ thư viện chuẩn `@openzeppelin/contracts` (`4.9.3`) và framework Hardhat (`2.12.5`) kèm `@nomicfoundation/hardhat-toolbox` (`^2.0.0`).
- **Tầng Frontend:** Sử dụng React (`18.2.0`), Chakra UI (`2.8.1`), Ethers.js v5 (`5.6.9` theo lockfile frontend; `5.7.2` tại lockfile gốc Hardhat), `qrcode.react` (`4.2.0`) để tạo mã QR dạng SVG và `html5-qrcode` (`2.3.8`) để quét mã từ camera.
- **Môi trường ví và trình duyệt:** Ví MetaMask thực hiện ký giao dịch on-chain và ký thông điệp chuẩn EIP-191 (`personal_sign`) khi khởi tạo `Dynamic QR`.

**Bảng 3.1. Phiên bản và thông số triển khai**

| Thành phần | Khai báo / cấu hình | Phiên bản hoặc giá trị thực tế |
| --- | --- | --- |
| Solidity | `pragma solidity ^0.8.17` | Trình biên dịch cấu hình `0.8.17` |
| Hardhat (gốc) | `^2.12.5` | Lockfile: `2.12.5` |
| OpenZeppelin (gốc) | `^4.9.3` | Lockfile: `4.9.3` |
| Ethers.js (gốc) | `^5.7.2` | Lockfile: `5.7.2` |
| Ethers.js (frontend) | `^5.4.7` | Lockfile: `5.6.9` |
| React / Chakra UI | `^18.2.0` / `^2.8.1` | Lockfile: `18.2.0` / `2.8.1` |
| Thư viện QR (render / scan) | `^4.2.0` / `^2.3.8` | `qrcode.react` `4.2.0` / `html5-qrcode` `2.3.8` |
| Mạng cục bộ | `LOCAL_RPC_URL` / Chain ID | `http://127.0.0.1:8545` / `31337` (`0x7a69`) |
| Giao diện | Bảng màu Dark Mode | Nền `#000000`, thẻ `#0c0c0c`, nhấn `#83c3ff`, bo góc `16px` |

#### 3.1.1. Công nghệ Smart Contract (Solidity ^0.8.17, OpenZeppelin ^4.9.3, Hardhat ^2.12.5)

Tầng hợp đồng thông minh của NFTix được biên dịch bằng Solidity `0.8.17` với cơ chế kiểm tra tràn số tích hợp sẵn và cấu trúc kế thừa chuẩn mực. Bộ công cụ Hardhat phối hợp cùng `@nomicfoundation/hardhat-toolbox` đảm nhiệm toàn bộ vòng đời biên dịch, kiểm thử tự động và triển khai.

- **Trình biên dịch và đầu ra artifact:** `hardhat.config.js` chỉ định `solidity: "0.8.17"`, biên dịch `contracts/Event.sol` để xuất ABI và bytecode vào thư mục `artifacts/contracts/Event.sol/`.
- **Thư viện OpenZeppelin `4.9.3`:** Hợp đồng `Event` kế thừa trực tiếp `@openzeppelin/contracts/token/ERC721/ERC721.sol` nhằm bảo đảm tính tương thích với tiêu chuẩn NFT ERC-721 và hàm `_safeMint()`.
- **Bộ kiểm thử Hardhat và Chai:** `@nomicfoundation/hardhat-toolbox` tích hợp Ethers.js, Mocha, Chai và `@nomicfoundation/hardhat-chai-matchers` để xác minh trạng thái lưu trữ, sự kiện log, lỗi revert và biến động số dư ETH.

#### 3.1.2. Công nghệ Frontend (React 18, Chakra UI, Ethers.js v5 và thư viện QR)

Ứng dụng web phía người dùng được phát triển trên React `18.2.0` và cấu hình bằng `react-scripts` `5.0.1` cho cả chế độ phát triển lẫn kiểm thử Jest. Hệ thống giao diện tận dụng Chakra UI `2.8.1` để xây dựng trải nghiệm nhất quán theo chủ đề tối trong `theme.js`.

- **Giao diện và thiết kế (`Chakra UI` & `theme.js`):** Khai báo các token màu `#000000`, `#0c0c0c`, `#141414`, `#83c3ff`, `#10B981`, `#F43F5E` cùng bộ font `Inter` và `JetBrains Mono`.
- **Giao tiếp hợp đồng (`Ethers.js` v5):** Khóa phiên bản `5.6.9` trong `frontend/package-lock.json` (tương thích khai báo `^5.4.7`), hỗ trợ cả `JsonRpcProvider` cho chế độ đọc và `Web3Provider` cho thao tác ký giao dịch qua ví.
- **Sinh và quét `Dynamic QR`:** `qrcode.react` (`4.2.0`) kết xuất mã QR sắc nét bằng thẻ `<QRCodeSVG />`, trong khi `html5-qrcode` (`2.3.8`) cung cấp bộ giải mã camera trực tiếp trên trình duyệt.

#### 3.1.3. Cấu hình môi trường mạng cục bộ (hardhat.config.js)

Tệp cấu hình `hardhat.config.js` nạp plugin `@nomicfoundation/hardhat-toolbox` và thiết lập phiên bản trình biên dịch `solidity: "0.8.17"`. Mạng blockchain cục bộ được khởi chạy bằng lệnh `npx hardhat node` trên cổng mặc định `8545` với Chain ID `31337`.

- **Cấu hình kết nối trong `Dapp.js`:** Frontend khai báo hằng số `LOCAL_RPC_URL = "http://127.0.0.1:8545"`, `HARDHAT_NETWORK_ID = "31337"` và `HARDHAT_CHAIN_HEX = "0x7a69"` để kết nối trực tiếp tới nút mạng Hardhat cục bộ.
- **Tự động chuyển và thêm mạng trên MetaMask:** Hàm `ensureLocalNetwork()` trong `Dapp.js` kiểm tra `eth_chainId`; nếu ví đang ở mạng khác, ứng dụng gọi `wallet_switchEthereumChain` và tự động gọi `wallet_addEthereumChain` với tên mạng `"Localhost 8545"` khi mã lỗi `4902` xuất hiện.
- **Quản lý thay đổi trạng thái ví:** `Dapp.js` đăng ký sự kiện `accountsChanged` và `chainChanged` trên `window.ethereum` để cập nhật tài khoản đang hoạt động hoặc tải lại trang khi người dùng chuyển mạng.

### 3.2. Triển khai Smart Contract

Kiến trúc on-chain của NFTix tách biệt tầng điều phối danh sách sự kiện và tầng nghiệp vụ phát hành vé thành hai hợp đồng trong `contracts/Event.sol`. Cách tiếp cận này bảo đảm mỗi sự kiện sở hữu địa chỉ hợp đồng, bộ đếm vé và quỹ doanh thu hoàn toàn độc lập.

#### 3.2.1. Cài đặt và phân tích chi tiết mã nguồn contracts/Event.sol (EventCreator và Event)

Tệp `contracts/Event.sol` cài đặt hợp đồng `EventCreator` theo mẫu Factory Pattern và hợp đồng `Event` kế thừa chuẩn `ERC721`. Toàn bộ các hàm ghi trạng thái trên `Event` được bảo vệ chặt chẽ bởi các modifier kiểm tra vai trò và giai đoạn hoạt động.

- **Hợp đồng `EventCreator`:** Lưu trữ mảng `Event[] public events`; hàm `createEvent(_numTickets, _price, _eventName, _eventSymbol)` khởi tạo `new Event(msg.sender, ...)`, lưu địa chỉ vào mảng và phát log `CreateEvent(msg.sender, address(e))`, còn `getEvents()` trả về toàn bộ danh sách sự kiện.
- **Kiểm soát truy cập và vòng đời:** Hợp đồng `Event` định nghĩa enum `Stages` (`Prep`, `Active`, `CheckinOpen`, `Closed`) và ba modifier `onlyOwner` (`"Only owner"`), `onlyOwnerOrStaff` (`"Not authorized"`) cùng `requiredStage(Stages _stage)` (`"Invalid event stage"`).
- **Mua và đúc vé (`buyTicket`):** Yêu cầu giai đoạn `Stages.Active`, kiểm tra `numTicketsLeft > 0` (`"Sold out"`) và `msg.value == price` (`"Incorrect payment amount"`), cập nhật `totalMinted++` và `numTicketsLeft--` trước khi gọi `_safeMint(msg.sender, ticketID)` và phát `CreateTicket`.
- **Soát vé một lần (`useTicket`):** Yêu cầu quyền `onlyOwnerOrStaff` và giai đoạn `Stages.CheckinOpen`, xác minh `_exists(ticketID)` (`"Ticket does not exist"`) và `!isUsed[ticketID]` (`"Ticket already used"`), ghi `isUsed[ticketID] = true` rồi phát `TicketUsed(address(this), ticketID, ownerOf(ticketID), block.timestamp)` trong khi giữ nguyên NFT trong ví người mua.
- **Quản trị và rút doanh thu:** Các hàm `setStage(Stages _stage)` và `setStaff(address _staff, bool _status)` chỉ cho phép `owner` thực thi; hàm `withdrawRevenue()` chuyển toàn bộ `address(this).balance` về `owner` qua `owner.call{value: amount}("")` và phát `OwnerWithdrawMoney`. Vé NFT vẫn kế thừa đầy đủ khả năng chuyển nhượng chuẩn `ERC721`.

#### 3.2.2. Kịch bản triển khai scripts/deploy.js — quy trình deploy và xuất tệp ABI

Kịch bản `scripts/deploy.js` tự động hóa quá trình triển khai hợp đồng factory `EventCreator` lên mạng đích và đồng bộ thông tin cấu hình sang thư mục mã nguồn giao diện. Nhờ đó, Frontend luôn đọc đúng địa chỉ triển khai mới nhất cùng tệp ABI tương ứng.

- **Triển khai hợp đồng gốc:** Script lấy tài khoản đầu tiên từ `ethers.getSigners()`, tạo factory `EventCreator`, gọi `EventCreator.deploy()` và chờ `eventCreator.deployed()` hoàn tất.
- **Xuất tệp cho Frontend:** Hàm `saveFrontendFiles()` tạo thư mục `frontend/src/contracts/` nếu chưa tồn tại và ghi ba tệp JSON gồm `contract-address.json` (chứa địa chỉ `EventCreator`), `EventCreator.json` và `Event.json`.
- **Lệnh triển khai chuẩn:** Khi chạy cùng nút mạng Hardhat hoạt động liên tục, hệ thống sử dụng lệnh `npx hardhat run scripts/deploy.js --network localhost` để tránh cảnh báo mất trạng thái của mạng Hardhat tạm thời.

#### 3.2.3. Kết quả biên dịch hợp đồng thông minh (artifacts/contracts/Event.sol/)

Quá trình biên dịch `contracts/Event.sol` bằng lệnh `npx hardhat compile` trên trình biên dịch Solidity `0.8.17` hoàn tất thành công và tạo ra các tệp JSON artifact trong `artifacts/contracts/Event.sol/`. Bảng 3.2 tổng hợp số lượng mục ABI và kích thước bytecode khởi tạo/triển khai đọc trực tiếp từ các tệp artifact.

**Bảng 3.2. Thông số artifact hợp đồng thông minh sau biên dịch**

| Tệp Artifact | Số mục ABI / Loại tệp | Bytecode khởi tạo / triển khai (byte) |
| --- | --- | --- |
| `Event.json` | 35 mục ABI | 16.579 / 14.280 |
| `EventCreator.json` | 4 mục ABI | 18.771 / 18.739 |
| `contract-address.json` | Tệp cấu hình JSON | Lưu địa chỉ `EventCreator` theo phiên node do `deploy.js` ghi |

### 3.3. Phát triển Frontend

Tầng Frontend của NFTix được thiết kế theo kiến trúc hướng thành phần (component-based) với giao diện OpenSea Dark Mode (`#000000` nền chính, `#0c0c0c` thẻ nổi bo `16px`, `#83c3ff` màu nhấn). Thành phần gốc `Dapp` quản lý dữ liệu blockchain tập trung, bốn tab nghiệp vụ đảm nhiệm luồng tương tác riêng biệt và tiện ích `ticketQr.js` thống nhất định dạng thông điệp ký và kiểm tra `Dynamic QR`.

#### 3.3.1. Tổ chức cấu trúc thư mục mã nguồn frontend/src/

Mã nguồn trong `frontend/src/` được phân tách rõ ràng theo vai trò giữa thành phần điều phối, các màn hình nghiệp vụ, lớp xử lý lỗi, tiện ích dùng chung và tệp ABI hợp đồng. Cấu trúc mô-đun này giúp tách bạch logic mật mã khỏi giao diện và tạo thuận lợi cho việc kiểm thử từng phần.

- **Thư mục `components/`:** Chứa thành phần gốc `Dapp.js`, các modal và tiện ích hiển thị gồm `TicketQrModal.js`, `QrScanner.js`, `TxSuccessModal.js` cùng các bộ kiểm thử `TicketQrModal.test.js` và `QrScanner.test.js`.
- **Thư mục `components/tabs/`:** Chứa năm thành phần phục vụ bốn tab điều hướng gồm `BuyTickets.js`, `MyTickets.js`, `EntryGate.js` (kèm `EntryGate.test.js`), `CreateEvent.js` và `MyEvents.js`.
- **Thư mục `components/error_handling/`:** Chứa các thành phần phản hồi trạng thái giao dịch và mạng gồm `WaitingForTransactionMessage.js`, `TransactionErrorMessage.js`, `NetworkErrorMessage.js`, `ConnectWallet.js`, `NoWalletDetected.js` và `Loading.js`.
- **Thư mục `utils/`, `contracts/` và gốc `src/`:** `utils/` chứa `ticketQr.js`, `ticketQr.test.js` và `eventCover.js`; `contracts/` lưu `contract-address.json`, `Event.json` và `EventCreator.json`; thư mục gốc `frontend/src/` chứa `index.js` và `theme.js`.

#### 3.3.2. Thành phần gốc Dapp.js: kết nối ví, provider và state

Thành phần `Dapp.js` đóng vai trò trung tâm điều phối kết nối RPC, quản lý phiên ví MetaMask và nạp toàn bộ danh sách sự kiện từ blockchain. Nhờ thiết kế cơ chế provider kép, người dùng có thể duyệt các sự kiện đang mở bán ngay cả trước khi kết nối ví.

- **Cơ chế Provider kép:** Khi `selectedAddress` chưa được thiết lập, `Dapp` khởi tạo `ethers.providers.JsonRpcProvider(LOCAL_RPC_URL)` ở chế độ chỉ đọc; khi người dùng kết nối ví, `ethers.providers.Web3Provider(window.ethereum)` cung cấp `signer` cho mọi giao dịch ghi.
- **Quản lý trạng thái toàn cục:** Duy trì các state `events`, `selectedAddress`, `balance`, `pendingPurchase`, `txBeingSent`, `transactionError`, `networkError`, `rpcConnected` và `txSuccess` phục vụ đồng bộ xuyên suốt các tab.
- **Nạp dữ liệu an toàn trước tác vụ bất đồng bộ:** Hàm `getEventsData()` gọi `EventCreator.getEvents()`, đọc song song các thuộc tính của từng `Event` qua `Promise.all()`, duyệt `ownerOf(j)` và `isUsed(j)` khi đã có ví kết nối, đồng thời dùng `eventsRequestIdRef` và `selectedAddressRef` để loại bỏ phản hồi lỗi thời.

#### 3.3.3. Màn hình 1 (BuyTickets.js): Khám phá danh sách sự kiện và khởi tạo giao dịch mua vé

Màn hình `BuyTickets` tương ứng với tab "Khám phá sự kiện", chuyên hiển thị các sự kiện đang ở giai đoạn `Active` (`stage === 1`) dưới dạng lưới thẻ trực quan. Thao tác chọn mua được tách thành bước trung gian nhằm giúp người dùng kiểm tra lại thông tin trước khi ký giao dịch thanh toán.

- **Hiển thị thông tin sự kiện:** Mỗi thẻ hiển thị ảnh bìa từ `getEventCover()`, ký hiệu token (`symbol`), trạng thái `Active` hoặc `Sold Out`, địa chỉ hợp đồng, giá vé ETH và tỷ lệ vé còn lại (`numTicketsLeft/numTickets`).
- **Khám phá không cần ví và kích hoạt mua:** Người dùng tự do xem sự kiện ở chế độ chỉ đọc; khi nhấn nút mua, `handleBuyClick()` tự động gọi `connectWallet()` nếu chưa có ví.
- **Chuyển tiếp sang bước thanh toán:** Hàm `onSelectPurchase(eventItem)` lưu thông tin sự kiện vào `pendingPurchase` và chuyển người dùng sang tab `MyTickets` mà chưa gửi giao dịch hay trừ ETH ngay lập tức.

> **[Hình minh họa – `image10.png`]**
>
> *Hình 3.1. Giao diện màn hình Khám phá sự kiện (BuyTickets)*

#### 3.3.4. Màn hình 2 (MyTickets.js & TicketQrModal.js): Thanh toán đúc vé NFT và hiển thị Dynamic QR

Màn hình `MyTickets` đảm nhiệm hai vai trò gồm hoàn tất thanh toán các đơn mua vé đang chờ trong `pendingPurchase` và quản lý bộ sưu tập vé NFT thuộc sở hữu của ví hiện tại. Đối với các vé chưa sử dụng, người dùng có thể mở `TicketQrModal` để tạo mã `Dynamic QR` phục vụ check-in tại cổng.

- **Thanh toán và đúc vé NFT (`handleConfirmPurchase`):** Gửi giao dịch `contract.buyTicket({ value: pendingPurchase.price })` bằng `BigNumber`, theo dõi `tx.hash` qua `txBeingSent`, chờ `tx.wait()` xác nhận `receipt.status !== 0`, trích xuất `ticketID` từ sự kiện `CreateTicket` và kích hoạt `TxSuccessModal`.
- **Phân loại trạng thái vé sở hữu:** Mỗi thẻ vé hiển thị `Token #ticketID`, địa chỉ hợp đồng và huy hiệu `Valid` hoặc `Used`; vé đã dùng bị vô hiệu hóa nút "Lấy mã QR" và chuyển sang nhãn "Đã sử dụng".
- **Modal hiển thị mã QR động (`TicketQrModal`):** Tự động gọi `createTicketQr()` một lần khi mở (bảo vệ chống ký lặp trong `React.StrictMode`), hiển thị mã QR nền trắng tương phản cao, thanh đếm ngược `30` giây từ `timestamp`, khóa nút "Copy chuỗi QR" khi hết hạn và cung cấp nút "Làm mới mã QR".

> **[Hình minh họa – `image11.png`]**
>
> *Hình 3.2. Giao diện màn hình Vé của tôi (MyTickets)*

#### 3.3.5. Cơ chế sinh, ký số và làm mới Dynamic QR (utils/ticketQr.js)

Tệp tiện ích `utils/ticketQr.js` đóng vai trò nguồn chân lý duy nhất (single source of truth) cho cấu trúc payload, định dạng thông điệp ký số và quy tắc kiểm tra thời hạn giữa ví người mua và cổng soát vé. Toàn bộ `Dynamic QR` đều có thời hạn hiệu lực `QR_TTL_MS = 30000` mili-giây (30 giây).

- **Khởi tạo và ký số (`createTicketQr`):** Đọc song song `ownerOf(tokenId)`, `isUsed(tokenId)` và `signer.getAddress()`, chỉ cho phép ký khi vé chưa dùng và ví đang kết nối khớp chủ sở hữu. Chuỗi thông điệp `ticketQrMessage` có dạng `${contractAddress}:${tokenId}:${timestamp}` được ký bằng `contract.signer.signMessage()` và kiểm tra lại `assertQrFresh()` cùng `verifyMessage()` ngay sau khi ví trả kết quả.
- **Phân tích cú pháp và kiểm tra thời hạn (`parseTicketQr` & `assertQrFresh`):** Giới hạn chuỗi đầu vào tối đa `4096` ký tự, xác thực JSON hợp lệ, kiểm tra địa chỉ hợp đồng, `tokenId` nguyên không âm an toàn, chữ ký hex 65 byte (`^0x[0-9a-fA-F]{130}$`) và điều kiện thời gian `0 < timestamp <= now` với `now - timestamp < QR_TTL_MS`.
- **Xác thực và xử lý lỗi (`verifyTicketQr` & `qrErrorMessage`):** Đối chiếu khớp địa chỉ sự kiện, khôi phục địa chỉ người ký bằng `ethers.utils.verifyMessage()`, kiểm tra đồng bộ dữ liệu on-chain và chuyển mã lỗi từ chối ví (`4001` hoặc `ACTION_REJECTED`) thành thông báo thân thiện để người dùng thử lại.

> **[Hình minh họa – `image12.png`]**
>
> *Hình 3.3. Giao diện Modal mã Dynamic QR (TicketQrModal)*

#### 3.3.6. Màn hình 3 (EntryGate.js & QrScanner.js): Quét mã QR, xác thực 4 lớp và ghi nhận sử dụng vé

Màn hình `EntryGate` phục vụ nhân viên cổng hoặc ban tổ chức kiểm tra vé của người tham dự theo hai phương thức: quét trực tiếp qua webcam (`QrScanner`) hoặc dán chuỗi JSON dự phòng. Trước khi gửi giao dịch `useTicket` lên blockchain, hệ thống áp dụng quy trình xác thực 4 lớp chặt chẽ nhằm loại bỏ vé giả, vé hết hạn hoặc vé đã qua sử dụng.

- **Thành phần quét camera (`QrScanner.js`):** Khởi tạo `Html5Qrcode` chỉ định định dạng `Html5QrcodeSupportedFormats.QR_CODE`, ưu tiên camera sau (`facingMode: "environment"`) ở tốc độ `10` fps, chỉ chuyển tiếp khung hình giải mã đầu tiên, tự động dừng/giải phóng camera khi unmount và hiển thị hướng dẫn dùng ô dán nếu không cấp được quyền camera.
- **Xác thực 4 lớp và khóa đồng thời (`EntryGate.js`):** Chỉ liệt kê các sự kiện ở trạng thái `CheckinOpen` (`stage === 2`). Biến `processingRef`, `operationRef` và `latestAddressRef` ngăn chặn gọi trùng lặp khi quét liên tiếp và hủy thao tác cũ nếu đổi ví. Hàm `verifyTicketQr()` lần lượt kiểm tra: (1) định dạng và sự kiện khớp hợp đồng đang chọn; (2) khôi phục chữ ký trùng `ownerOf(tokenId)`; (3) vé chưa dùng (`!isUsed`), đúng giai đoạn `CheckinOpen`, ví soát vé là `owner` hoặc `staff`; (4) `assertQrFresh()` còn trong `30` giây.
- **Ghi nhận on-chain và hiển thị `TxSuccessModal`:** Sau khi `useTicket(payload.tokenId)` được `tx.wait()` xác nhận `receipt.status === 1`, `EntryGate` hiển thị modal `Soát vé thành công` kèm `Token #tokenId` và `TxHash` (tách biệt với lỗi làm mới dữ liệu sau đó). Đối với các giao dịch tại `MyTickets`, `CreateEvent` và `MyEvents`, `Dapp.js` sử dụng `TxSuccessModal` dùng chung để thông báo kết quả xác nhận kèm `Token #` và `TxHash`.

> **[Vị trí chèn ảnh chụp màn hình – Hình 3.6]**
>
> Ảnh chụp màn hình tab Soát vé (Entry Gate) hiển thị hộp chọn sự kiện đang ở giai đoạn CheckinOpen, nút bật camera quét QR / ô dán chuỗi payload dự phòng và modal thông báo Soát vé thành công kèm Token # và TxHash.
>
> *Hình 3.6. Giao diện cổng soát vé (EntryGate) và kết quả xác thực 4 lớp*

> **[Vị trí chèn ảnh chụp màn hình – Hình 3.7]**
>
> Ảnh chụp màn hình modal TxSuccessModal hiển thị thông báo giao dịch thành công trên blockchain cùng tên sự kiện, huy hiệu Token # và mã Transaction Hash kèm nút Copy TxHash.
>
> *Hình 3.7. Modal thông báo giao dịch thành công kèm TxHash (TxSuccessModal)*

#### 3.3.7. Màn hình 4 (MyEvents.js & CreateEvent.js): Quản lý sự kiện, phân quyền nhân viên và rút doanh thu

Phân hệ "Ban tổ chức" tích hợp hai thành phần `CreateEvent` và `MyEvents` để chủ sự kiện khởi tạo hợp đồng vé mới và điều hành toàn bộ vòng đời sự kiện đã tạo. Mọi thao tác quản trị đều gửi giao dịch on-chain thông qua ví MetaMask của chủ sở hữu và cập nhật lại số liệu doanh thu sau khi có receipt.

- **Khởi tạo sự kiện mới (`CreateEvent.js`):** Nhận tên sự kiện, ký hiệu token (`symbol`), số lượng vé phát hành và giá vé ETH; quy đổi giá sang wei bằng `ethers.utils.parseEther()` trước khi gọi `eventCreator.createEvent()` và mở `TxSuccessModal` khi hoàn tất.
- **Quản lý sự kiện và chuyển giai đoạn (`MyEvents.js`):** Lọc danh sách sự kiện có `owner` trùng `selectedAddress`, hiển thị giá vé, số vé còn lại, doanh thu (`revenueEth`) và cho phép chuyển đổi giữa 4 giai đoạn `Prep`, `Active`, `CheckinOpen`, `Closed` qua `setStage()`.
- **Cấp quyền nhân viên và rút doanh thu:** Cung cấp biểu mẫu kiểm tra địa chỉ hợp lệ (`ethers.utils.isAddress`) để gọi `setStaff(staffAddr, true)` cấp quyền soát vé và nút `withdrawRevenue()` chuyển toàn bộ doanh thu ETH về ví ban tổ chức (kích hoạt khi `revenue > 0`).

> **[Hình minh họa – `image13.png`]**
>
> *Hình 3.4. Giao diện quản lý sự kiện của tôi (MyEvents)*

> **[Vị trí chèn ảnh chụp màn hình – Hình 3.5]**
>
> Ảnh chụp màn hình biểu mẫu Tạo sự kiện mới trong tab Ban tổ chức gồm 4 trường nhập liệu (Tên sự kiện, Ký hiệu Token, Số lượng vé phát hành, Giá vé ETH) và nút Tạo sự kiện.
>
> *Hình 3.5. Giao diện khởi tạo sự kiện mới (CreateEvent)*

## CHƯƠNG 4. KIỂM THỬ VÀ ĐÁNH GIÁ

### 4.1. Chiến lược Kiểm thử

Chiến lược kiểm thử của NFTix được thiết kế theo mô hình nhiều lớp từ quy tắc bất biến trên Smart Contract đến tương tác bất đồng bộ trên giao diện web và luồng tích hợp toàn trình. Trọng tâm kiểm thử tập trung vào các nhánh từ chối nhằm ngăn chặn phát hành sai vé, check-in lặp hoặc hiển thị sai trạng thái giao dịch.

- **Lớp 1 — Unit Test Smart Contract:** Xác minh toàn bộ logic trạng thái, phân quyền `onlyOwner` / `onlyOwnerOrStaff`, thanh toán `msg.value`, đúc NFT tuần tự, chống dùng lại vé và rút doanh thu trên Hardhat Network.
- **Lớp 2 — Component & Logic Test Frontend:** Kiểm chứng quy ước ký và xác thực `Dynamic QR`, cơ chế đếm ngược 30 giây, quản lý camera trong `React.StrictMode` và luồng chặn giao dịch trùng tại `EntryGate` bằng Jest.
- **Lớp 3 — Kiểm thử tích hợp End-to-End (E2E):** Chạy kịch bản demo toàn trình 7 bước (`IT01`–`IT07`) trên trình duyệt kết nối MetaMask với nút mạng `npx hardhat node` để xác nhận sự phối hợp đồng bộ giữa ví, giao diện và hợp đồng.

#### 4.1.1. Phạm vi kiểm thử: Smart Contract (Unit Test) và Frontend (Component Test)

Bộ kiểm thử tự động bao phủ hai tầng độc lập gồm kiểm thử hợp đồng thông minh trong `test/Event.js` và bốn tệp kiểm thử Frontend viết bằng Jest. Cách tổ chức này cho phép kiểm chứng nhanh mọi thay đổi logic ngay trên môi trường phát triển cục bộ.

- **Phạm vi Smart Contract (`test/Event.js`):** Thực thi trên Hardhat Network với các tài khoản và ETH thử nghiệm, kiểm tra từ khâu factory tạo sự kiện đến thanh toán, soát vé và rút tiền.
- **Phạm vi Frontend (`Jest`):** Gồm `ticketQr.test.js`, `TicketQrModal.test.js`, `QrScanner.test.js` và `EntryGate.test.js`, kết hợp ví Ethers thực tế cho ký/khôi phục chữ ký trong `ticketQr.test.js` cùng các mock cho RPC, receipt và camera.

#### 4.1.2. Công cụ kiểm thử tự động: Hardhat, Chai, @nomicfoundation/hardhat-chai-matchers

Tầng hợp đồng sử dụng bộ công cụ chuẩn của Hardhat gồm Mocha để định nghĩa `describe`/`it`, Chai cho các khẳng định `expect` và `@nomicfoundation/hardhat-chai-matchers` cho các phép kiểm tra đặc thù EVM. Tầng Frontend sử dụng Jest tích hợp sẵn trong `react-scripts` để mô phỏng thời gian và trạng thái bất đồng bộ.

- **Matcher chuyên dụng cho Blockchain:** Sử dụng `revertedWith` để xác minh chính xác thông báo lỗi revert, `emit`/`withArgs` (kết hợp `anyValue` cho `block.timestamp`) để kiểm tra log sự kiện và `changeEtherBalances` để đối chiếu số dư ETH.
- **Kỹ thuật giả lập thời gian và bất đồng bộ trên Jest:** Sử dụng `jest.useFakeTimers()` để kiểm tra chính xác ngưỡng hết hạn `30.000` ms của mã `Dynamic QR` và các `Promise` điều khiển tay để mô phỏng ví ký chậm hoặc RPC trả về trễ.

#### 4.1.3. Kỹ thuật tối ưu môi trường kiểm thử bằng loadFixture()

Trong `test/Event.js`, hàm `deployFactoryAndEventFixture()` sử dụng `loadFixture` từ `@nomicfoundation/hardhat-network-helpers` để thiết lập trạng thái khởi đầu chuẩn hóa cho mọi ca kiểm thử. Kỹ thuật này giúp mỗi bài kiểm thử chạy trên một bản chụp (snapshot) EVM sạch mà không cần triển khai lại hợp đồng từ đầu.

- **Cấu hình fixture chuẩn hóa:** Khởi tạo 5 vai trò ví (`owner`, `buyer1`, `buyer2`, `staffMember`, `outsider`), triển khai `EventCreator` và một hợp đồng `Event` mẫu với `NUM_TICKETS = 2`, `PRICE = 0.05 ETH`.
- **Bảo toàn tính cô lập và tốc độ:** Sau ca đầu tiên, `loadFixture` khôi phục trạng thái EVM về snapshot ban đầu, đảm bảo không rò rỉ trạng thái giữa các ca kiểm thử và giữ tổng thời gian chạy ở mức 1 giây.

### 4.2. Kiểm thử Smart Contract (test/Event.js)

Bộ kiểm thử hợp đồng thông minh trong `test/Event.js` gồm 12 ca kiểm thử (`it`) được chia thành 6 nhóm chức năng bao quát toàn bộ các hàm công khai và điều kiện biên của `EventCreator` và `Event`. Bảng 4.1 tổng hợp phạm vi và kết quả thực thi của từng nhóm.

**Bảng 4.1. Kết quả kiểm thử smart contract**

| Nhóm kiểm thử | Số ca (`it`) | Kết quả / Nội dung xác minh |
| --- | --- | --- |
| `EventCreator` Factory | 1 | Đạt – tạo hợp đồng con, phát `CreateEvent`, liệt kê `getEvents()`, kiểm tra tham số |
| `Event` Deployment & Constructor | 2 | Đạt – khởi tạo biến trạng thái mặc định `Prep` và từ chối tham số không hợp lệ |
| Stage Management (`setStage`) | 2 | Đạt – cập nhật giai đoạn kèm `StageChanged` và chặn ví ngoài `owner` |
| Purchasing & Minting (`buyTicket`) | 3 | Đạt – kiểm tra `Active`, kiểm tra `msg.value`, đúc ID tuần tự và chặn khi `Sold out` |
| Staff & Gate Check-in (`setStaff` & `useTicket`) | 2 | Đạt – cấp/thu hồi `staff`, kiểm tra quyền, chống dùng lại và giữ nguyên NFT |
| Revenue Checkout (`withdrawRevenue`) | 2 | Đạt – kiểm tra quyền `owner`, số dư bằng 0 và chuyển đủ ETH doanh thu |
| **Tổng cộng** | **12** | **12/12 ca đạt (`npx hardhat test`)** |

#### 4.2.1. Nhóm kiểm thử EventCreator Factory (tạo và liệt kê sự kiện)

Nhóm kiểm thử này xác nhận khả năng tạo lập và quản lý danh sách hợp đồng sự kiện độc lập của `EventCreator`. Ca kiểm thử gọi `createEvent` với đầy đủ tham số và đối chiếu trực tiếp trạng thái hợp đồng con vừa sinh.

- **Xác minh log và danh sách:** Kiểm tra sự kiện `CreateEvent` phát ra đúng `creator` và `eventAddress`, đồng thời `getEvents()` trả về mảng chứa chính xác địa chỉ sự kiện mới.
- **Đối chiếu hợp đồng con:** Gắn ABI `Event` vào `createdAddress` để xác nhận `owner`, `name`, `symbol`, `numTickets`, `price` và `stage` (`Stages.Prep`) khớp hoàn toàn dữ liệu khởi tạo. Kết quả: 1/1 ca đạt.

#### 4.2.2. Nhóm kiểm thử Event Deployment & Constructor (khởi tạo biến trạng thái và kiểm tra điều kiện đầu vào)

Hai ca kiểm thử trong nhóm này đảm bảo hàm khởi tạo `constructor` của hợp đồng `Event` thiết lập đúng giá trị mặc định và từ chối các tham số vi phạm ràng buộc cơ bản.

- **Trạng thái khởi tạo chuẩn:** Xác nhận `owner`, `name`, `symbol`, `numTickets`, `numTicketsLeft` bằng `NUM_TICKETS`, `totalMinted` bằng `0`, `price` và `stage` ở trạng thái `Stages.Prep`.
- **Từ chối đối số sai:** Xác nhận revert với `"Invalid owner"` khi `_owner` là `AddressZero` và `"Number of tickets must be > 0"` khi `_numTickets` bằng `0`. Kết quả: 2/2 ca đạt.

#### 4.2.3. Nhóm kiểm thử Stage Management (chuyển đổi giai đoạn và phân quyền chủ sở hữu)

Nhóm kiểm thử tập trung vào hàm `setStage` nhằm bảo đảm chỉ chủ sự kiện mới có quyền điều chuyển vòng đời sự kiện qua các trạng thái `Active` và `CheckinOpen`.

- **Cập nhật giai đoạn hợp lệ:** Chủ sự kiện `owner` chuyển thành công sang `Stages.Active` và `Stages.CheckinOpen`, đồng thời phát sự kiện `StageChanged` với giá trị tương ứng.
- **Kiểm soát quyền truy cập:** Tài khoản `buyer1` (ngoài chủ sở hữu) bị chặn với thông báo `"Only owner"`. Kết quả: 2/2 ca đạt.

#### 4.2.4. Nhóm kiểm thử Purchasing & Minting NFTs (buyTicket, đúc NFT tuần tự, kiểm tra giá và số lượng)

Ba ca kiểm thử kiểm tra toàn diện quy trình mua vé ở các tình huống hợp lệ và ngoại lệ, từ ràng buộc giai đoạn mở bán, khớp giá thanh toán cho đến điều kiện hết vé.

- **Kiểm tra giai đoạn và số tiền thanh toán:** Mua vé ngoài `Stages.Active` bị revert với `"Invalid event stage"`; gửi thiếu (`PRICE.sub(1)`) hoặc thừa (`PRICE.add(1)`) bị từ chối với `"Incorrect payment amount"`.
- **Đúc NFT tuần tự và giới hạn số lượng:** Hai lượt mua hợp lệ của `buyer1` và `buyer2` lần lượt phát `CreateTicket` với `ticketID` `0` và `1`, cập nhật `totalMinted`, `numTicketsLeft`, `ownerOf` và `isUsed == false`; lượt mua thứ ba của `outsider` bị chặn với `"Sold out"`. Kết quả: 3/3 ca đạt.

#### 4.2.5. Nhóm kiểm thử Staff Authorization & Gate Check-in (cấp quyền nhân viên, soát vé và chống dùng lại vé)

Hai ca kiểm thử xác minh cơ chế phân quyền nhân viên `setStaff` và toàn bộ các điều kiện kiểm soát tại hàm `useTicket` khi soát vé vào cổng.

- **Cấp và thu hồi quyền nhân viên:** Chặn ví ngoài quyền (`"Only owner"`) và địa chỉ `AddressZero` (`"Invalid staff address"`); xác nhận `owner` cấp (`true`) và thu hồi (`false`) quyền cho `staffMember` kèm log `StaffUpdated`.
- **Quy trình soát vé an toàn:** Xác nhận `useTicket` bị chặn khi sai giai đoạn (`"Invalid event stage"`), sai quyền (`"Not authorized"`) hoặc vé không tồn tại (`"Ticket does not exist"`); khi hợp lệ, `staffMember` check-in `Token #0` phát `TicketUsed`, đặt `isUsed(0) == true`, giữ nguyên `ownerOf(0) == buyer1.address` và chặn lần quét lại với `"Ticket already used"`. Kết quả: 2/2 ca đạt.

#### 4.2.6. Nhóm kiểm thử Organizer Revenue Checkout (withdrawRevenue, kiểm tra biến động số dư ETH)

Nhóm kiểm thử cuối cùng đối chiếu quyền rút doanh thu và tính chính xác của dòng tiền ETH chuyển từ hợp đồng `Event` về ví ban tổ chức.

- **Chặn truy cập và rút khi rỗng:** Tài khoản `buyer1` bị chặn với `"Only owner"` và lệnh rút khi số dư bằng `0` bị từ chối với `"No revenue to withdraw"`.
- **Đối chiếu biến động số dư:** Sau khi bán 2 vé (`0,1 ETH`), `withdrawRevenue()` giảm số dư hợp đồng về `0`, tăng số dư `owner` đúng `PRICE.mul(2)` qua `changeEtherBalances` và phát `OwnerWithdrawMoney(owner.address, amount)`. Kết quả: 2/2 ca đạt.

#### 4.2.7. Tổng hợp kết quả kiểm thử tự động: 12/12 ca đạt

Việc thực thi bộ kiểm thử hợp đồng bằng lệnh `npx hardhat test` hoàn tất với kết quả `12 passing (1s)` và mã thoát `0`. Toàn bộ 12 ca đều vượt qua các khẳng định về trạng thái lưu trữ, sự kiện log, lỗi revert và biến động số dư ETH.

- **Độ tin cậy của hợp đồng:** Mọi cơ chế bảo vệ cốt lõi gồm Factory Pattern, kiểm soát 4 giai đoạn `Stages`, định giá chính xác, đúc NFT tuần tự, chống dùng lại vé không đốt NFT và rút tiền độc quyền cho `owner` đều hoạt động đúng thiết kế.
- **Tốc độ hồi quy:** Nhờ `loadFixture()`, toàn bộ bộ test hoàn thành trong 1 giây, tạo điều kiện kiểm chứng tức thì mỗi khi chỉnh sửa mã nguồn Solidity.

### 4.3. Kiểm thử Thành phần Frontend

Bộ kiểm thử Frontend chạy bằng lệnh `npm test -- --watchAll=false --runInBand` (với `CI=true`) trong thư mục `frontend/` hoàn tất với 4/4 test suite và 47/47 ca kiểm thử đạt trong `9,157` giây. Nhiều ca được mở rộng tham số đầu vào thông qua `test.each` để bao phủ đầy đủ các trường hợp biên của payload QR. Bảng 4.2 thống kê kết quả theo từng tệp kiểm thử.

**Bảng 4.2. Kết quả kiểm thử frontend**

| Tệp kiểm thử / Nhóm | Số ca | Kết quả và phạm vi chính |
| --- | --- | --- |
| `utils/ticketQr.test.js` | 32 | Đạt – sinh/ký/xác thực `Dynamic QR`, biên `30s` và các tình huống lỗi (gồm `test.each`) |
| `components/TicketQrModal.test.js` | 4 | Đạt – `StrictMode`, đếm ngược `30s`, khóa copy khi hết hạn và xử lý hủy ký |
| `components/QrScanner.test.js` | 4 | Đạt – vòng đời camera trong `StrictMode`, chống callback trùng và thông báo lỗi quyền |
| `components/tabs/EntryGate.test.js` | 7 | Đạt – luồng xác thực 4 lớp, khóa gửi trùng giao dịch và hiển thị kết quả sau receipt |
| **Tổng cộng** | **47** | **4/4 test suite đạt (`9,157` giây)** |

#### 4.3.1. Kiểm thử logic tạo và xác thực mã QR động (ticketQr.test.js)

Tệp `ticketQr.test.js` thực hiện 32 ca kiểm thử (bao gồm các tập dữ liệu mở rộng từ `test.each`) đối với bốn hàm trong `ticketQr.js` bằng ví Ethers thử nghiệm và mock trạng thái hợp đồng. Các ca kiểm thử bao quát cả trường hợp hợp lệ lẫn các vector tấn công làm giả hoặc sử dụng lại mã.

- **Kiểm tra cấu trúc và ngưỡng biên thời gian:** Từ chối JSON lỗi, chuỗi vượt quá `4096` ký tự, kiểu dữ liệu sai hoặc thời gian tương lai; kiểm chứng chính xác ngưỡng `29.999` ms vẫn hợp lệ và đúng `30.000` ms hết hạn trước khi gọi RPC.
- **Kiểm tra chữ ký và trạng thái on-chain:** Từ chối payload sai hợp đồng sự kiện, giả mạo `tokenId`, chữ ký của ví khác, chữ ký của chủ cũ sau khi chuyển NFT, vé `isUsed == true`, sai giai đoạn `stage` hoặc ví cổng không có quyền staff.
- **Kiểm tra độ trễ bất đồng bộ:** Xác nhận từ chối nếu RPC hoặc thao tác xác nhận ví kéo dài vượt ngưỡng `QR_TTL_MS`, cũng như chặn tạo QR khi vé đã dùng hoặc ví không thuộc quyền sở hữu. Kết quả: 32/32 ca đạt.

#### 4.3.2. Kiểm thử giao diện hiển thị mã QR và bộ đếm ngược (TicketQrModal.test.js)

Tệp `TicketQrModal.test.js` gồm 4 ca kiểm thử xác minh hành vi vòng đời React, bộ đếm ngược thời gian thực bằng fake timer và xử lý từ chối ký của `TicketQrModal`.

- **Chống ký lặp và bộ đếm hết hạn:** Xác nhận mở modal trong `React.StrictMode` chỉ gọi `createTicketQr` đúng 1 lần; khi trôi qua `QR_TTL_MS`, giao diện báo hết hạn, vô hiệu hóa nút `Copy chuỗi QR` và cho phép bấm làm mới để lấy chữ ký mới.
- **Xử lý hủy ký và đóng modal sớm:** Khi ví từ chối với mã `4001`, modal hiển thị thông báo thử lại mà không sinh textarea; khi đóng modal trong lúc đang chờ ký, payload trả về muộn sẽ bị bỏ qua. Kết quả: 4/4 ca đạt.

#### 4.3.3. Kiểm thử tích hợp webcam quét mã QR (QrScanner.test.js)

Tệp `QrScanner.test.js` gồm 4 ca kiểm thử sử dụng mock của `Html5Qrcode` để kiểm soát chính xác thời điểm khởi tạo, giải mã và giải phóng tài nguyên camera trình duyệt.

- **Quản lý tài nguyên camera:** Xác nhận trong `React.StrictMode` chỉ mở đúng 1 camera và tự động gọi `stop()`/`clear()` khi unmount, kể cả khi quá trình khởi động camera hoàn tất muộn sau khi component đã đóng.
- **Chống đọc trùng và dự phòng lỗi quyền:** Chỉ chuyển tiếp frame giải mã đầu tiên tới `onScan` và hiển thị thông báo hướng dẫn dán chuỗi QR khi bị trình duyệt từ chối quyền camera (`NotAllowedError`). Kết quả: 4/4 ca đạt.

#### 4.3.4. Kiểm thử luồng soát vé xác thực 4 lớp (EntryGate.test.js)

Tệp `EntryGate.test.js` thực hiện 7 ca kiểm thử kiểm soát chặt chẽ trình tự bất đồng bộ giữa bước xác thực `verifyTicketQr`, giao dịch `useTicket`, xác nhận `receipt` và cập nhật dữ liệu sau check-in.

- **Ngăn chặn giao dịch sai hoặc trùng lặp:** QR không hợp lệ tuyệt đối không gọi `useTicket`; các callback quét trùng liên tiếp chỉ phát sinh 1 giao dịch duy nhất; đổi ví giữa lúc xác minh sẽ tự động hủy thao tác gửi giao dịch.
- **Bảo toàn tính chính xác trạng thái giao dịch:** Modal `Soát vé thành công` chỉ hiển thị sau khi `tx.wait()` trả về `status === 1`; nếu `receipt` thất bại hoặc người dùng hủy trên ví, nút xác thực được mở khóa để thử lại; lỗi khi refresh số dư không làm mất kết quả check-in đã thành công. Kết quả: 7/7 ca đạt.

#### 4.3.5. Kiểm thử Tích hợp — Luồng Demo 5 Bước Toàn trình

Phiên kiểm thử tích hợp end-to-end (E2E) đã được thực hiện trực tiếp trên trình duyệt kết nối ví MetaMask với nút mạng cục bộ `npx hardhat node` (`http://127.0.0.1:8545`, Chain ID `31337`), sử dụng ba tài khoản thử nghiệm tương ứng với Ban tổ chức (Organizer), Người mua vé (Buyer) và Nhân viên cổng (Staff). Toàn bộ 7 kịch bản kiểm thử tích hợp (`IT01`–`IT07`) từ khâu tạo sự kiện, mua và đúc `Token #0`, ký `Dynamic QR`, soát vé tại `EntryGate` đến thu hồi quyền staff và rút doanh thu đều được xác nhận đạt.

- **Khởi tạo sự kiện, mua vé và tạo `Dynamic QR` (`IT01`–`IT02`):** Ban tổ chức triển khai sự kiện mẫu (2 vé, giá `0,05` ETH) qua `createEvent` và chuyển sang `Active`; người mua kết nối MetaMask đúng mạng `Localhost 8545`, hoàn tất `buyTicket` nhận `TxHash` trên `TxSuccessModal`, sở hữu `Token #0` và ký thông điệp EIP-191 để sinh `Dynamic QR` đếm ngược `30` giây.
- **Soát vé qua camera/dán chuỗi và chống tái sử dụng (`IT03`–`IT05`):** Tại giai đoạn `CheckinOpen`, nhân viên cổng thực hiện quét camera và dán payload trên `EntryGate`, vượt qua 4 lớp xác thực để gửi `useTicket`, nhận modal `Soát vé thành công` kèm `TxHash` sau `tx.wait()`; kiểm tra lại thấy `isUsed = true`, NFT giữ nguyên trong ví người mua và lần quét lại bị chặn.
- **Kiểm tra biên bảo mật và quản trị (`IT06`–`IT07`):** Hệ thống từ chối mã QR quá hạn `30` giây hoặc mang chữ ký chủ cũ sau khi chuyển nhượng token; sau khi thu hồi quyền bằng `setStaff(addr, false)`, ví nhân viên bị chặn tại cổng, trong khi ví ban tổ chức gọi `withdrawRevenue()` nhận đủ toàn bộ số dư ETH của sự kiện. Bảng 4.3 tổng hợp kết quả kiểm thử thực tế.

**Bảng 4.3. Kết quả kiểm thử tích hợp toàn trình (Local Hardhat + MetaMask)**

| Mã / Bước | Kết quả xác minh thực tế | Trạng thái |
| --- | --- | --- |
| `IT01` – Kết nối, tạo sự kiện và mua vé | Kết nối MetaMask đúng mạng `Localhost 8545` (`31337`); tạo sự kiện qua `createEvent`, mua vé qua `buyTicket` nhận `TxHash` trên `TxSuccessModal`, đúc `Token #0` cho ví người mua và giảm `numTicketsLeft`. | Đạt (Đã kiểm thử thực tế) |
| `IT02` – Tạo và làm mới `Dynamic QR` | Ví chủ vé ký EIP-191 không tốn gas trên `TicketQrModal`; mã QR hiển thị kèm đếm ngược `30` giây chính xác, tự khóa sao chép khi hết hạn và làm mới chữ ký mới thành công. | Đạt (Đã kiểm thử thực tế) |
| `IT03` – Quét QR bằng camera tại `EntryGate` | Camera đọc đúng payload QR, xác thực đủ 4 lớp (sự kiện, chữ ký chủ vé, chưa dùng / `CheckinOpen` / quyền staff, hạn `30` giây) và chỉ gửi một giao dịch `useTicket`. | Đạt (Đã kiểm thử thực tế) |
| `IT04` – Dán chuỗi QR dự phòng | Ô dán JSON payload tại `EntryGate` giải mã và thực thi quy trình xác thực 4 lớp cùng giao dịch `useTicket` đồng nhất với luồng quét camera. | Đạt (Đã kiểm thử thực tế) |
| `IT05` – Xác nhận receipt và chống dùng lại vé | Modal `Soát vé thành công` chỉ hiển thị sau khi `tx.wait()` trả về `receipt.status === 1` kèm `TxHash`; vé cập nhật `isUsed = true`, NFT vẫn thuộc ví người mua và lần quét lại bị chặn. | Đạt (Đã kiểm thử thực tế) |
| `IT06` – Từ chối QR hết hạn / chuyển NFT | Mã QR quá `30` giây hoặc mang chữ ký của chủ sở hữu cũ sau khi chuyển nhượng token đều bị `verifyTicketQr()` chặn trước khi gửi giao dịch lên blockchain. | Đạt (Đã kiểm thử thực tế) |
| `IT07` – Thu hồi quyền staff và rút doanh thu | Ví nhân viên sau khi thu hồi quyền qua `setStaff(addr, false)` bị chặn khi soát vé; ví Ban tổ chức gọi `withdrawRevenue()` nhận đủ toàn bộ số dư ETH của hợp đồng. | Đạt (Đã kiểm thử thực tế) |

## CHƯƠNG 5. KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN

### 5.1. Kết quả đạt được

Đề tài đã hoàn thiện hệ thống quản lý và phát hành vé sự kiện NFTix dựa trên kiến trúc lai (Hybrid On-chain & Off-chain), kết hợp tính minh bạch của hợp đồng thông minh ERC-721 với trải nghiệm quét mã `Dynamic QR` thuận tiện. Toàn bộ các luồng nghiệp vụ chính từ khởi tạo sự kiện, mua vé, xuất trình QR đến soát vé và rút doanh thu đều đã được hiện thực hóa và kiểm chứng đồng bộ.

- **Kiến trúc Smart Contract tách biệt và an toàn:** Cặp hợp đồng `EventCreator` và `Event` đáp ứng tạo sự kiện độc lập qua Factory Pattern, mua vé đúc NFT tuần tự (`Token #0`, `#1`, ...), quản lý 4 giai đoạn vòng đời, phân quyền `staff`, check-in một lần không đốt NFT và rút doanh thu cho `owner`.
- **Giao diện Web3 đồng bộ và trực quan:** Hệ thống Frontend React + Chakra UI cung cấp 4 phân hệ (`BuyTickets`, `MyTickets`, `EntryGate`, `CreateEvent` / `MyEvents`), hỗ trợ cơ chế `Dynamic QR` ký số EIP-191 hiệu lực `30` giây, camera quét mã kèm ô dán dự phòng và `TxSuccessModal` hiển thị `TxHash`.
- **Chất lượng kiểm thử toàn diện:** Hoàn tất 12/12 ca unit test Smart Contract (`npx hardhat test`), 47/47 ca component/logic test Frontend (`Jest`) và 7/7 kịch bản tích hợp E2E (`IT01`–`IT07`) trên mạng Hardhat cục bộ kết nối MetaMask.

### 5.2. Hạn chế còn tồn tại

Bên cạnh các kết quả đạt được ở quy mô triển khai thử nghiệm, hệ thống NFTix vẫn còn một số hạn chế về cơ chế bảo mật on-chain, độ hoàn thiện nghiệp vụ và khả năng mở rộng hiệu năng. Việc chỉ rõ các giới hạn này giúp xác định lộ trình cải tiến cụ thể cho các phiên bản tiếp theo.

- **Giới hạn an toàn xác thực và chữ ký:** Chữ ký EIP-191 và thời hạn `30` giây của `Dynamic QR` hiện được kiểm tra tại client (`verifyTicketQr`), trong khi `useTicket` trên hợp đồng chỉ kiểm tra `onlyOwnerOrStaff` mà chưa xác minh chữ ký hay `nonce` on-chain; payload QR chưa ràng buộc `chainId` và đồng hồ lệch giữa các thiết bị có thể ảnh hưởng ngưỡng hết hạn.
- **Giới hạn nghiệp vụ sự kiện và giao diện quản trị:** Hợp đồng chưa tích hợp chống đầu cơ theo ví, giới hạn giá bán lại thứ cấp, cơ chế hoàn tiền/hủy sự kiện, sơ đồ ghế hay metadata URI chi tiết cho từng vé; `setStage` cho phép chuyển tự do giữa các giá trị enum, `withdrawRevenue` chưa ràng buộc giai đoạn sự kiện và giao diện `MyEvents` hiện chỉ gọi `setStaff(addr, true)` mà chưa có nút thu hồi trực tiếp trên UI.
- **Giới hạn hiệu năng, kiểm thử nâng cao và hạ tầng:** `Dapp.getEventsData()` duyệt tuyến tính toàn bộ `totalMinted` bằng các lời gọi `ownerOf` và `getEvents()` chưa phân trang; mỗi lượt check-in tốn giao dịch, phí gas và phụ thuộc RPC liên tục. Ngoài ra, môi trường Hardhat `2.12.5` phát sinh cảnh báo tương thích khi chạy trên Node.js phiên bản mới (như `v24.20.0`), và hệ thống chưa thực hiện đo độ phủ mã nguồn (coverage), kiểm toán bảo mật độc lập (audit) hay kiểm thử tải trên mạng thử nghiệm/công khai.

### 5.3. Hướng phát triển trong tương lai

Để đưa NFTix từ phiên bản nguyên mẫu nghiên cứu lên môi trường vận hành thực tế quy mô lớn, nhóm phát triển định hướng nâng cấp đồng thời cả tầng giao thức Smart Contract, giao diện quản trị và hạ tầng mạng lưới. Các cải tiến được chia theo thứ tự ưu tiên từ ngắn hạn đến dài hạn.

- **Hoàn thiện giao diện và môi trường triển khai (ngắn hạn):** Bổ sung thao tác thu hồi nhân viên (`setStaff(addr, false)`) trực tiếp trên giao diện `MyEvents`, cố định môi trường Node.js LTS tương thích hoàn toàn với Hardhat, bổ sung kiểm thử coverage và các ca đối kháng cho tình huống hợp đồng nhận ETH từ chối giao dịch khi rút tiền.
- **Xác thực chữ ký có cấu trúc on-chain (EIP-712):** Thiết kế payload ký chuẩn EIP-712 chứa `chainId`, địa chỉ hợp đồng `Event`, `tokenId`, `nonce` dùng một lần và `deadline` để `useTicket` trực tiếp xác minh chữ ký chủ vé ngay trong Smart Contract, loại bỏ hoàn toàn mức tin cậy vào client.
- **Mở rộng hiệu năng và triển khai Layer 2 (dài hạn):** Thay thế cơ chế quét tuyến tính bằng dịch vụ chỉ mục (indexer) lắng nghe event log kết hợp phân trang sự kiện; triển khai lên các mạng Layer 2 phí thấp (Arbitrum, Optimism hoặc Polygon) kết hợp tài trợ gas (Meta-Transaction) cùng nghiệp vụ hoàn tiền, bán lại có kiểm soát và kiểm toán bảo mật độc lập.

#### 5.3.1. Phương án tối ưu hóa tầng đọc dữ liệu JSON-RPC cho Dapp.js

Nhằm khắc phục ngay hạn chế về độ trễ đọc dữ liệu và nguy cơ chạm ngưỡng giới hạn tần suất (`HTTP 429 – Rate Limit`) khi đưa hệ thống từ mạng cục bộ Hardhat lên các mạng thử nghiệm hoặc mạng công khai mà **không cần thay đổi Smart Contract `Event.sol` hay tệp ABI**, nhóm đề xuất phương án tối ưu hóa tập trung trực tiếp tại thành phần gốc `frontend/src/components/Dapp.js` theo 3 nội dung: phân tích vấn đề, giải pháp kỹ thuật và lộ trình triển khai.

- **Phân tích 4 điểm nghẽn hiện tại trong `Dapp.js`:**
  1. *Quét tuyến tính `ownerOf(j)` gây bão JSON-RPC (dòng 150–166):* Hàm `getEventsData()` gọi `balanceOf(addr)` để lấy `myTicketsNum` nhưng sau đó vẫn chạy vòng lặp `for` tuần tự từ `0` đến `totalMinted - 1` gọi `await thisEvent.ownerOf(j)` — kể cả khi người dùng sở hữu `0` vé và không dừng sớm khi đã tìm đủ số lượng vé. Ở quy mô `10` sự kiện × `2.000` vé, một lượt tải trang có thể phát sinh trên `20.000` lời gọi RPC nối đuôi nhau.
  2. *Duyệt danh sách sự kiện tuần tự (dòng 115–186):* Vòng lặp đọc thông tin các hợp đồng trong `eventAddresses` chờ xử lý xong từng sự kiện rồi mới chuyển sang sự kiện tiếp theo, khiến độ trễ tăng tuyến tính theo số lượng sự kiện.
  3. *Gọi tách rời `balanceOf(addr)` (dòng 133–152):* Lời gọi `balanceOf` nằm ngoài khối `Promise.all()` đọc 9 thuộc tính của mỗi sự kiện, làm phát sinh thêm một vòng chờ mạng không cần thiết.
  4. *Tần suất polling số dư ví quá dày (dòng 248–250):* `setInterval` gọi `provider.getBalance(selectedAddress)` mỗi `1.000ms` (`60` request/phút/người dùng) ngay cả khi người dùng không thực hiện giao dịch hoặc đang ẩn tab trình duyệt, trong khi các phân hệ giao dịch đã chủ động gọi `updateBalance()` ngay sau khi hoàn tất.

- **Giải pháp tối ưu hóa tại tầng Frontend (an toàn, giữ nguyên hợp đồng):**
  1. *Gộp `balanceOf(addr)` và bỏ qua tức thì (Short-circuit):* Đưa `thisEvent.balanceOf(addr)` vào chung khối `Promise.all()` đọc thông tin sự kiện; nếu `myTicketsNum === 0` thì bỏ qua hoàn toàn bước dò vé cho sự kiện đó.
  2. *Khai thác Event Log `Transfer` của chuẩn ERC-721:* Tận dụng sự kiện `Transfer(address indexed from, address indexed to, uint256 indexed tokenId)` có sẵn từ OpenZeppelin ERC-721 thông qua `thisEvent.queryFilter(thisEvent.filters.Transfer(null, addr))`. Chỉ với `1` lời gọi RPC, hệ thống thu được tập `tokenId` ứng viên mà ví từng nhận, loại trùng bằng `Set`, sau đó chỉ xác minh lại `ownerOf(id)` và `isUsed(id)` cho đúng tập ứng viên nhỏ này để bảo đảm các vé đã chuyển nhượng đi không còn hiển thị.
  3. *Điều áp đồng thời bằng helper `runInBatches` kết hợp cơ chế dự phòng:* Giới hạn số request chạy song song theo lô (ví dụ `5` sự kiện/lô và `20` `tokenId`/lô) để vừa rút ngắn thời gian phản hồi vừa không xả lũ làm quá tải RPC node. Trường hợp RPC bị giới hạn phạm vi `eth_getLogs`, tự động chuyển sang phương án dự phòng quét theo lô kèm điều kiện dừng sớm `myTickets.length >= myTicketsNum`.
  4. *Giãn chu kỳ và kiểm soát hiển thị cho polling số dư:* Tăng chu kỳ `setInterval` từ `1.000ms` lên `15.000ms`, chỉ gọi `updateBalance()` khi `document.visibilityState === "visible"` và lắng nghe `visibilitychange` để đồng bộ ngay khi người dùng quay lại tab.

*Bảng 5.1. So sánh chi phí lời gọi JSON-RPC trong `Dapp.js` trước và sau phương án tối ưu*

| Kịch bản truy vấn (10 sự kiện × 2.000 vé đã mint) | Cơ chế hiện tại (`Dapp.js`) | Sau tối ưu (`Transfer` log + Batching + Short-circuit) | Mức cải thiện |
| :--- | :--- | :--- | :--- |
| Ví chưa mua vé nào (`0` vé ở cả 10 sự kiện) | `> 20.100` RPC calls tuần tự | `~100` RPC calls (đọc metadata + `balanceOf` theo lô, **0** lệnh `ownerOf`) | Giảm `> 99%` |
| Ví mua `2` vé ở 1 sự kiện (9 sự kiện còn lại `0` vé) | `> 20.100` RPC calls tuần tự | `~105` RPC calls (`1` lệnh `queryFilter` + `4` lệnh kiểm `ownerOf`/`isUsed`) | Giảm `> 99%` |
| Đứng yên trên trang trong `30` giây (đã kết nối ví) | `30` lệnh `eth_getBalance` (`1s`/lần) | Tối đa `2` lệnh `eth_getBalance` (`15s`/lần, tạm dừng khi ẩn tab) | Giảm `~93%` |

- **Cách thức triển khai và tiêu chí kiểm chứng (4 bước):**
  1. *Xây dựng hàm tiện ích điều áp:* Bổ sung `runInBatches(items, batchSize, worker)` và `fetchOwnedTickets(thisEvent, addr, currentUser, myTicketsNum, totalMinted)` hỗ trợ đường nhanh qua `Transfer` log và fallback quét theo lô có dừng sớm, sắp xếp kết quả tăng dần theo `ticketID`.
  2. *Tái cấu trúc `getEventsData()` trong `Dapp.js` (dòng 96–208):* Tách hàm đọc từng sự kiện, gộp `balanceOf` vào `Promise.all()`, thay vòng lặp sự kiện bằng `runInBatches(eventAddresses, 5, ...)`, đồng thời giữ nguyên cơ chế chống điều kiện tranh chấp `eventsRequestIdRef` và cấu trúc `eventsData` để không ảnh hưởng tới các màn hình `BuyTickets`, `MyTickets`, `EntryGate` và `MyEvents`.
  3. *Cập nhật cơ chế polling số dư (dòng 248–255):* Điều chỉnh khoảng thời gian lên `15.000ms`, kiểm tra trạng thái hiển thị tab và đăng ký/dọn dẹp sự kiện `visibilitychange` đúng chuẩn vòng đời React `useEffect`.
  4. *Kiểm thử hồi quy và đo đạc trên Chrome DevTools (tab Network → `127.0.0.1:8545`):* Chạy toàn bộ bộ kiểm thử Frontend (`npm test`) đảm bảo giữ nguyên tỷ lệ đạt, sau đó xác minh 4 kịch bản thực tế: (i) tài khoản `0` vé không phát sinh lệnh `ownerOf`; (ii) tài khoản sở hữu `2/50` vé giảm mạnh số lượng request; (iii) sau khi chuyển nhượng NFT sang ví khác, vé biến mất khỏi ví cũ và xuất hiện đúng ở ví mới; (iv) đứng yên `30` giây chỉ phát sinh tối đa `2` lệnh `eth_getBalance`.

## TÀI LIỆU THAM KHẢO

- [1]. S. Nakamoto; Bitcoin: A Peer-to-Peer Electronic Cash System; Bitcoin.org; 2008. Truy cập tại: https://bitcoin.org/bitcoin.pdf
- [2]. Ethereum.org; Technical introduction to Ethereum; Ethereum Foundation; 2026. Truy cập tại: https://ethereum.org/en/developers/docs/intro-to-ethereum/
- [3]. Ethereum.org; Consensus mechanisms; Ethereum Foundation; 2026. Truy cập tại: https://ethereum.org/en/developers/docs/consensus-mechanisms/
- [4]. Solidity Team; Introduction to Smart Contracts (Solidity v0.8.17); Ethereum Foundation; 2022. Truy cập tại: https://docs.soliditylang.org/en/v0.8.17/introduction-to-smart-contracts.html
- [5]. Ethereum.org; Gas and fees; Ethereum Foundation; 2026. Truy cập tại: https://ethereum.org/en/developers/docs/gas/
- [6]. W. Entriken, D. Shirley, J. Evans và N. Sachs; ERC-721: Non-Fungible Token Standard; Ethereum Improvement Proposals (EIP-721); 2018. Truy cập tại: https://eips.ethereum.org/EIPS/eip-721
- [7]. OpenZeppelin; ERC721 (OpenZeppelin Contracts 4.x); OpenZeppelin Docs; 2023. Truy cập tại: https://docs.openzeppelin.com/contracts/4.x/erc721
- [8]. Ethers.js; Signers (Tài liệu Ethers v5); Ethers Docs; 2023. Truy cập tại: https://docs.ethers.org/v5/api/signer/
- [9]. Ethers.js; Signing Key (Tài liệu Ethers v5); Ethers Docs; 2023. Truy cập tại: https://docs.ethers.org/v5/api/utils/signing-key/
- [10]. Ticketmaster; Ticketmaster Launches Token-Gated Sales, Enabling Artists to Reward Fans With Prioritized Ticket Access & Concert Experiences Through NFTs; Ticketmaster Business; 27/03/2023. Truy cập tại: https://business.ticketmaster.com/nft-token-gated-sales/
- [11]. GET Protocol; GET Protocol Documentation – Digital Twin NFT Ticketing; GET Protocol; 2023. Truy cập tại: https://docs.get-protocol.io/
- [12]. Solidity Team; Solidity v0.8.17 Documentation (Contracts & Types); Ethereum Foundation; 2022. Truy cập tại: https://docs.soliditylang.org/en/v0.8.17/
- [13]. Nomic Foundation; Hardhat Documentation – Ethereum Development Environment; Nomic Foundation; 2023. Truy cập tại: https://hardhat.org/docs
- [14]. M. Miller, D. Finlay, K. Zick và cộng sự; EIP-191: Signed Data Standard & MetaMask personal_sign Specification; Ethereum Improvement Proposals / MetaMask Docs; 2016–2024. Truy cập tại: https://eips.ethereum.org/EIPS/eip-191
