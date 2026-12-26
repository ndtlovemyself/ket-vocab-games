# Hướng dẫn bật Đăng nhập Google &amp; Thống kê lượt truy cập (Firebase miễn phí 0đ)

Hệ thống đã tích hợp sẵn ở **cả 4 trang** (`index.html`, `ket-play/`, `ket-fire/`, `ket-krunker/`) và trang quản trị **`admin.html`**. Hiện tại web chạy ở chế độ an toàn (**chưa khóa người chơi**) cho đến khi bạn dán cấu hình Firebase thật vào `shared/firebase-config.js`.

## 5 bước cài đặt nhanh (~3 phút)

### Bước 1 — Tạo dự án Firebase miễn phí
1. Mở https://console.firebase.google.com/ và đăng nhập Gmail của bạn.
2. Bấm **Create a project / Add project**, đặt tên (ví dụ: `ket-vocab-games`).
3. Giữ nguyên gói mặc định **Spark (miễn phí 0đ)**, không cần thẻ tín dụng.

### Bước 2 — Bật Đăng nhập Google (Authentication)
1. Menu trái → **Build → Authentication → Get started**.
2. Tab **Sign-in method** → chọn **Google** → bật **Enable** → chọn Support email → **Save**.
3. Tab **Settings → Authorized domains** → bấm **Add domain** → thêm:
   - `ndtlovemyself.github.io`
   (giữ nguyên `localhost` để test cục bộ).

### Bước 3 — Tạo cơ sở dữ liệu Cloud Firestore
1. Menu trái → **Build → Firestore Database → Create database**.
2. Chọn **Start in production mode** → Next.
3. Chọn vùng gần Việt Nam: **`asia-southeast1` (Singapore)** → Create.

### Bước 4 — Dán Firestore Security Rules
Mở tab **Rules** trong Firestore, thay `your_gmail@gmail.com` bằng **Gmail của bạn (chữ thường)** rồi bấm **Publish**:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.lower() in [
          "your_gmail@gmail.com"
        ];
    }

    // Dữ liệu học tập: chỉ chính học viên đó hoặc Admin được đọc/ghi
    match /users/{uid} {
      allow read, write: if request.auth != null
        && (request.auth.uid == uid || isAdmin());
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

### Bước 5 — Dán 6 dòng cấu hình vào `shared/firebase-config.js`
1. Vào **Project Settings (biểu tượng bánh răng) → Your apps → Web (`</>`)**.
2. Đặt nickname app (ví dụ: `ket-web`) → **Register app** (không cần chọn Hosting).
3. Copy 6 giá trị `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId` dán vào file `shared/firebase-config.js`.
4. Điền Gmail quản trị vào mảng `adminEmails` trong `shared/firebase-config.js`.
5. Commit và push lên GitHub Pages (hoặc gửi thẳng 6 dòng config + Gmail cho Antigravity để cập nhật và đẩy tự động).

## Xem trước ngay lập tức (chưa cần Firebase)
- Xem cổng đăng nhập Google: thêm `?preview_auth=1` vào bất kỳ URL nào, hoặc bấm nút **👁 Xem thử** ở góc dưới phải.
- Xem bảng thống kê quản trị (dữ liệu mẫu): mở `admin.html?demo=1`.

## Hạn mức miễn phí (Firebase Spark Plan)
- Đăng nhập Google: không giới hạn người dùng thực tế (~50.000 MAU/tháng miễn phí).
- Firestore: 50.000 lượt đọc/ngày, 20.000 lượt ghi/ngày, 1 GB lưu trữ — dư sức cho hàng trăm học sinh mỗi ngày.
- Tự đồng bộ gộp (union) từ đã thuộc giữa thiết bị cũ và đám mây; tách biệt sạch dữ liệu khi đổi tài khoản Google trên cùng máy tính.
