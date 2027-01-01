# Hướng dẫn cài tự duyệt đơn tự động SePay Free (0đ · 3 phút)

Worker này nhận Webhook từ **SePay** (`my.sepay.vn`), tự đối soát chuyển khoản ngân hàng VietQR, mở khóa khóa học trực tiếp trên **Firebase Firestore Spark 0đ**, giữ nguyên hoa hồng CTV và gọi **Apps Script** gửi Gmail xác nhận cho học viên.

> **Bảo mật:** Tuyệt đối **không** dán `SEPAY_API_KEY` hay file JSON Service Account vào Git hoặc mã nguồn web. Chỉ lưu trong **Variables and Secrets** của Cloudflare Worker.

## Bước 1: Tạo tài khoản SePay Free & nối ngân hàng
1. Đăng ký tài khoản tại `https://my.sepay.vn` (gói Free ~50 giao dịch/tháng).
2. Vào **Ngân hàng → Liên kết tài khoản**, kết nối tài khoản ngân hàng nhận tiền bạn đang cấu hình trong `admin.html` (MB, VCB, BIDV, ACB, TPBank, VPBank...). Lưu ý SePay không hỗ trợ Ví MoMo.

## Bước 2: Lấy Firebase Service Account JSON (0đ)
1. Mở **Firebase Console** → chọn project `ket-vocab-games`.
2. Bấm biểu tượng bánh răng → **Project settings** → tab **Service accounts**.
3. Bấm **Generate new private key** → tải về 1 file `.json`.

## Bước 3: Triển khai Cloudflare Worker miễn phí (0đ)
**Cách nhanh nhất trên trình duyệt (không cần cài CLI):**
1. Đăng ký/đăng nhập `https://dash.cloudflare.com`.
2. Vào **Workers & Pages → Create → Create Worker**, đặt tên `lmsndt-sepay-webhook`, bấm **Deploy**.
3. Bấm **Edit code**, xóa toàn bộ code mẫu, dán nội dung file `sepay-worker/src/index.js` (hoặc bấm nút **Copy code Cloudflare Worker SePay** ngay trong `admin.html` → tab **Giá & Mã**), rồi bấm **Deploy**.
4. Vào tab **Settings → Variables and Secrets → Add**:
   - `SEPAY_API_KEY` (loại **Secret**): tự đặt chuỗi ngẫu nhiên dài >= 16 ký tự (ví dụ 32 ký tự chữ + số).
   - `FIREBASE_SERVICE_ACCOUNT_JSON` (loại **Secret**): dán nguyên nội dung file `.json` ở Bước 2.
5. Sao chép URL Worker (dạng `https://lmsndt-sepay-webhook.<subdomain>.workers.dev`). Kiểm tra mở link `/health` thấy `"ok": true` và `"sepayKey": true`, `"firebaseSa": true`.

## Bước 4: Gắn Webhook trên SePay & bật trong Admin
1. Trên `https://my.sepay.vn`, vào **Webhooks → Thêm webhook**:
   - **URL:** `https://lmsndt-sepay-webhook.<subdomain>.workers.dev/webhook/sepay`
   - **Sự kiện:** Chỉ tiền vào (`Có tiền vào`)
   - **Xác thực:** Chọn **API Key**, dán đúng giá trị `SEPAY_API_KEY` ở Bước 3.
   - Bấm lưu và thử **Gửi test** (hoặc chuyển thử 2.000đ).
2. Mở `https://lmsndt.ap.vn/admin.html` → tab **Giá & Mã** → **Cấu hình tài khoản nhận tiền (Ngân hàng / MoMo)**:
   - Chọn đúng ngân hàng + STK đã liên kết SePay.
   - Tích chọn **⚡ Bật chế độ tự duyệt đơn tự động qua SePay (15–45 giây)**.
   - Bấm **Lưu tài khoản nhận tiền**.

Từ lúc này, khi học viên chuyển khoản đúng số tiền và nội dung (`PLDC ABC123`, `CSVH ABC123`...), hệ thống sẽ tự duyệt trong 15–45 giây và tự gửi Gmail báo học viên.
