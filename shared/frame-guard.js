/* LMS Của NDT — Clickjacking / iframe guard for Admin & CTV portals */
(function () {
  "use strict";
  try {
    if (window.self !== window.top) {
      document.documentElement.style.display = "none";
      try {
        window.top.location.replace(window.self.location.href);
      } catch (_e) {
        document.addEventListener("DOMContentLoaded", function () {
          document.documentElement.style.display = "";
          document.body.textContent = "Trang quản trị LMS Của NDT không cho phép nhúng trong khung (iframe).";
        });
      }
    }
  } catch (_outer) {
    document.documentElement.style.display = "none";
  }
})();
