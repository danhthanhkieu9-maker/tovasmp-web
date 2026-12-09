# Hướng Dẫn Chỉnh Sửa & Deploy Website TovaSMP (`tovasmp.net`)

Bộ mã nguồn website **TovaSMP** được viết hoàn toàn bằng **HTML5 + CSS3 + Vanilla JavaScript** (không cần server backend, không cần build tool), sẵn sàng triển khai miễn phí lên **Cloudflare Pages** hoặc **GitHub Pages**.

---

## 1. Cấu trúc thư mục

```text
tovasmp-web/
├── index.html             # Trang chủ chính
├── css/
│   └── style.css          # Giao diện Vàng Cam - Hắc Diện Thạch (biến :root ở đầu file)
├── js/
│   ├── config.js          # Tệp cấu hình trung tâm (IP, Port, link Discord, Store, MXH...)
│   └── main.js            # Xử lý API trạng thái server, copy IP, toast, tab, FAQ, hiệu ứng
├── assets/
│   ├── logo.png           # Logo TovaSMP đã tách nền trong suốt
│   └── favicon.png        # Icon tab trình duyệt (64x64)
└── HUONG_DAN_DEPLOY.md    # Tệp hướng dẫn này
```

---

## 2. Chỉnh sửa nhanh thông tin trong `js/config.js`

Mở tệp `js/config.js` bằng bất kỳ trình soạn thảo văn bản nào (VS Code, Notepad++, Acode trên điện thoại...) và cập nhật các mục sau:

- **Thông tin máy chủ (`server`):**
  - `ip`: địa chỉ kết nối (mặc định `"tovasmp.net"`).
  - `bedrockPort`: cổng cho điện thoại PE/Bedrock (mặc định `"19132"`).
  - `versionLabel`: phiên bản hiển thị (ví dụ `"1.21+ (Java & Bedrock)"`).
- **Liên kết (`links`):**
  - `store`: đường dẫn trang Cửa hàng / Nạp thẻ của bạn.
  - `discord`: link mời vào máy chủ Discord.
  - `discordServerId`: dán **Server ID** (nếu bạn bật *Server Settings → Widget → Enable Server Widget* trong Discord) để website tự động hiển thị số thành viên đang online. Nếu chưa dùng thì để trống `""`.
  - `tiktok`, `youtube`: link trang mạng xã hội của máy chủ. Nếu kênh nào chưa tạo, để trống `""` thì nút tương ứng sẽ tự động ẩn gọn gàng ở chân trang.
- **Tính năng cụm SMP (`smpShowcase.features`), Luật chơi (`rules`) và Câu hỏi thường gặp (`faqs`):** sửa trực tiếp chữ trong mảng, lưu lại là website tự cập nhật.

---

## 3. Đưa website lên Cloudflare Pages & gắn tên miền `tovasmp.net`

### Cách A: Tải trực tiếp file ZIP (Nhanh nhất — 2 phút)
1. Đăng nhập vào [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Ở menu bên trái, chọn **Workers & Pages** → bấm **Create** → chuyển sang tab **Pages** → chọn **Upload assets** (Direct Upload).
3. Đặt tên dự án, ví dụ: `tovasmp-web` → bấm **Create project**.
4. Giải nén `TovaSMP-Web.zip` (hoặc kéo thả trực tiếp thư mục chứa `index.html`, `css/`, `js/`, `assets/`) vào khung tải lên.
5. Bấm **Deploy site**. Sau vài giây website sẽ chạy ngay trên tên miền phụ `*.pages.dev`.

### Cách B: Kết nối qua GitHub (Tự động cập nhật khi sửa code)
1. Tạo một repository mới trên GitHub và tải toàn bộ các tệp bên trong thư mục dự án lên nhánh `main`.
2. Vào **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Chọn repository vừa tạo.
4. Giữ nguyên cấu hình build trống:
   - **Framework preset:** `None`
   - **Build command:** *(để trống)*
   - **Build output directory:** `/` *(hoặc để trống)*
5. Bấm **Save and Deploy**.

### Gắn tên miền riêng `tovasmp.net` (không ảnh hưởng IP game Minecraft)
> **Lưu ý quan trọng:** Nếu `tovasmp.net` hiện đang trỏ bản ghi `A` trực tiếp về IP máy chủ Minecraft để người chơi vào game, bạn có 2 lựa chọn chuẩn:
> - **Phương án 1 (Khuyên dùng khi chạy chung 1 tên miền):** Giữ nguyên `tovasmp.net` (DNS Only / mây xám) cho Minecraft, hoặc cấu hình bản ghi **SRV** (`_minecraft._tcp.tovasmp.net` trỏ về `play.tovasmp.net` mây xám) rồi gắn `tovasmp.net` vào Cloudflare Pages!
> - **Phương án 2 (Đơn giản nhất):** Gắn tên miền phụ `web.tovasmp.net` hoặc `www.tovasmp.net` vào Cloudflare Pages để không đụng chạm bản ghi `A` của máy chủ game.

**Các bước gắn tên miền trên Cloudflare Pages:**
1. Mở dự án `tovasmp-web` trong **Cloudflare Pages** → chọn tab **Custom domains**.
2. Bấm **Set up a custom domain** → nhập `tovasmp.net` (hoặc `www.tovasmp.net`).
3. Nếu tên miền đang quản lý DNS ngay trên tài khoản Cloudflare đó, bấm **Activate domain** để Cloudflare tự tạo bản ghi CNAME và cấp chứng chỉ HTTPS (SSL) miễn phí.
4. Chờ 1–5 phút để SSL kích hoạt là truy cập được qua `https://tovasmp.net`.

---

## 4. Kiểm tra sau khi deploy
- Mở trang web trên cả máy tính và điện thoại, thử bấm **Sao chép IP** để thấy thông báo Toast màu vàng cam.
- Chuyển qua lại 2 tab **PC (Java Edition)** và **Điện thoại (PE / Bedrock)** ở mục *Hướng dẫn tham gia*.
- Xác nhận mục trạng thái tự cập nhật số người chơi đang online từ `https://api.mcsrvstat.us/3/tovasmp.net`.
