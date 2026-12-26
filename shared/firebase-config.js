/*
 * Cấu hình Firebase cho hệ thống Đăng nhập Google, Đồng bộ tiến độ học
 * và Thống kê lượt truy cập (A2 & KET Vocab Games).
 *
 * Chỉ cần tạo 1 dự án Firebase miễn phí (gói Spark 0đ), dán 6 thông số
 * Web App Config bên dưới và điền Gmail quản trị của bạn.
 * Xem hướng dẫn chi tiết từng bước tại: FIREBASE_SETUP.md hoặc admin.html
 */

window.KET_FIREBASE_CONFIG = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "PASTE_YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_YOUR_PROJECT_ID",
  storageBucket: "PASTE_YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "PASTE_YOUR_MESSAGING_SENDER_ID",
  appId: "PASTE_YOUR_APP_ID"
};

window.KET_AUTH_SETTINGS = {
  // true: bắt buộc đăng nhập Google mới được dùng web (chỉ kích hoạt sau khi đã dán config thật)
  requireLogin: true,

  // Danh sách Gmail được phép vào trang quản trị admin.html xem thống kê & danh sách người học
  adminEmails: [
    "PASTE_YOUR_GMAIL@gmail.com"
  ],

  // Tên hiển thị trên màn hình đăng nhập Google
  siteName: "A2 & KET Vocab Games",

  // Phiên bản Firebase SDK (CDN Modular ESM)
  firebaseVersion: "10.14.1"
};
