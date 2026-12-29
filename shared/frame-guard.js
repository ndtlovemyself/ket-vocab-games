/* LMS Của NDT — Clickjacking / iframe guard for Academic, Admin & CTV pages */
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
          document.body.textContent = "Nội dung LMS Của NDT không cho phép nhúng trong khung (iframe) để bảo vệ bản quyền học thuật.";
        });
      }
    }
  } catch (_outer) {
    document.documentElement.style.display = "none";
  }
})();
