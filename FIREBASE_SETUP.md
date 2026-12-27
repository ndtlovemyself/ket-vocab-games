# Hướng dẫn bật Đăng nhập Google, Thống kê &amp; Thanh toán VIP 20.000đ (Firebase miễn phí 0đ)

Hệ thống đã tích hợp sẵn ở **cả 5 trang** (`index.html`, `ket-play/`, `ket-fire/`, `ket-krunker/`, `listening-tests/`) và trang quản trị **`admin.html`**.

## 5 bước cài đặt nhanh (~3 phút)

### Bước 1 — Tạo dự án Firebase miễn phí
1. Mở https://console.firebase.google.com/ và đăng nhập Gmail của bạn.
2. Bấm **Create a project / Add project**, đặt tên (ví dụ: `ket-vocab-games`).
3. Giữ nguyên gói mặc định **Spark (miễn phí 0đ)**, không cần thẻ tín dụng.

### Bước 2 — Bật Đăng nhập Google (Authentication)
1. Menu trái → **Build → Authentication → Get started**.
2. Tab **Sign-in method** → chọn **Google** → bật **Enable** → chọn Support email → **Save**.
3. Tab **Settings → Authorized domains** → bấm **Add domain** → thêm `lmsndt.ap.vn` (và `ndtlovemyself.github.io` làm dự phòng).

### Bước 3 — Tạo cơ sở dữ liệu Cloud Firestore
1. Menu trái → **Build → Firestore Database → Create database**.
2. Chọn **Start in production mode** → vùng **`asia-southeast1` (Singapore)** → Create.

### Bước 4 — Dán Firestore Security Rules (bảo mật VIP 20.000đ &amp; nạp đề riêng)
Mở tab **Rules** trong Firestore, thay `your_gmail@gmail.com` bằng **Gmail quản trị (chữ thường)** rồi bấm **Publish**:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.lower() in [
          "nguyenducthinh1128@gmail.com"
        ];
    }

    // Dữ liệu học tập: chỉ chính học viên đó hoặc Admin được đọc/ghi
    match /users/{uid} {
      allow read, write: if request.auth != null
        && (request.auth.uid == uid || isAdmin());
    }

    // Quyền VIP 20.000đ: học viên chỉ được đọc quyền của mình, CHỈ Admin được cấp/hủy
    match /entitlements/{uid} {
      allow read: if request.auth != null
        && (request.auth.uid == uid || isAdmin());
      allow write: if isAdmin();
    }

    // Yêu cầu xác nhận đã chuyển khoản 20.000đ: học viên tạo & đọc đơn của mình, Admin duyệt/từ chối
    match /payment_requests/{reqId} {
      allow read: if request.auth != null
        && (resource.data.uid == request.auth.uid || isAdmin());
      allow create: if request.auth != null
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.status == 'pending'
        && request.resource.data.keys().hasAll(['uid', 'email', 'amount', 'txCode', 'status']);
      allow update, delete: if isAdmin();
    }

    // Cấu hình VietQR nhận tiền 20.000đ: chỉ người đã đăng nhập đọc để hiện mã QR, CHỈ Admin sửa
    match /config/payment {
      allow read: if request.auth != null;
      allow write: if isAdmin();
    }

    // Đề nghe bổ sung do Admin tự nạp: chỉ người đã đăng nhập đọc, CHỈ Admin thêm/xóa
    match /custom_tests/{testId} {
      allow read: if request.auth != null;
      allow write: if isAdmin();
    }

    // Bộ đếm lượt truy cập: mọi người mở web được tăng bộ đếm, chỉ Admin được đọc
    match /analytics/summary {
      allow read: if isAdmin();
      allow create, update: if request.resource.data.keys()
        .hasOnly(['totalVisits', 'uniqueBrowsers', 'pages', 'lastVisitAt']);
    }

    match /analytics_daily/{day} {
      allow read: if isAdmin();
      allow create, update: if request.resource.data.keys()
        .hasOnly(['date', 'total', 'uniqueBrowsers', 'pages', 'updatedAt']);
    }
  }
}
```

### Bước 5 — Cài đặt STK VietQR 20.000đ ngay trên `admin.html`
1. Mở `admin.html` và đăng nhập Gmail quản trị.
2. Ở mục **🏦 Cấu hình VietQR nhận tiền 20.000đ**: chọn ngân hàng VN, nhập Số tài khoản, Tên chủ TK, số tiền (`20000`), tiền tố mã CK (`KETVIP`), xem trước QR và bấm **💾 Lưu cấu hình VietQR**.
3. Khi học viên hoàn thành 2 đề miễn phí/cấp ở `listening-tests/` và chuyển khoản 20.000đ, đơn sẽ hiện ở mục **💳 Duyệt thanh toán 20.000đ** → bấm **✓ Duyệt &amp; Mở VIP** 1 click là xong!
4. Có thể tự bổ sung đề nghe hoặc file MP3 riêng tại mục **🎧 Nạp đề nghe / MP3 riêng**.

## Xem trước nhanh
- Thử giao diện quản trị VIP + duyệt thanh toán: `admin.html?demo=1`
- Trang luyện nghe CEFR A1–C2: `listening-tests/`
