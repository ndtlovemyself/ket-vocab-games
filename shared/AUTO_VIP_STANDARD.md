# Chuẩn Auto-VIP Toàn Hệ Thống (LMS Của NDT)

Mọi môn học trả phí **hiện có và mọi môn mới thêm về sau** trên `https://lmsndt.ap.vn/` BẮT BUỘC tích hợp chuẩn Auto-VIP sau để **CTV đang hoạt động**, **danh sách Gmail VIP (cả 1 tháng lẫn Vĩnh viễn)** và **VIP Full Toàn Web (`vipAll`)** tự động được mở khóa ngay mà Admin không cần duyệt lại từng môn.

## 1. Nạp script chuẩn trong HTML môn mới
```html
<script src="../shared/auth-sync.js?v=202612autovip1"></script>
<script src="../shared/monthly-vip.js?v=202612autovip1"></script>
```

## 2. Gọi 1 dòng duy nhất trong `paywall.js` của môn mới
Đọc cờ `vipAll: Boolean(d.vipAll)` từ `entitlements/{uid}` và đặt đầu hàm `isUnlocked()` / `isVipActive()`:

```js
function isUnlocked() {
  if (_simulateFree) return false;
  if (window.LMSAutoVip && window.LMSAutoVip.isUnlocked(_ent)) return true;
  if (_ent.myNewSubjectFlag) return true;
  return Boolean(window.KETReferral && window.KETReferral.isFreeUnlocked("my_new_scope"));
}
```

Và đăng ký lắng nghe cập nhật tự động:
```js
if (window.LMSAutoVip && typeof window.LMSAutoVip.onChange === "function") {
  window.LMSAutoVip.onChange(emit);
}
```

## 3. Đối tượng được tự động mở khóa mọi môn mới
1. **Super Admin** (`KETAuth.isAdmin`)
2. **Cộng tác viên đang hoạt động** (`ctv_staff/{email}.active === true`)
3. **Danh sách Gmail VIP trong Admin** (`entitlements/_monthly_vip_admin` → hash `config/payment.monthlyVipHashes`):
   - Gói **1 tháng** (`30days` / `calendar_month`): tự mở mọi môn hiện có & môn mới cho đến hết hạn, sau đó tự reset.
   - Gói **Vĩnh viễn** (`lifetime` / `perm: true`): tự mở mọi môn hiện có & môn mới vĩnh viễn, không bị ảnh hưởng khi reset đợt tháng.
4. **VIP Full Toàn Web Vĩnh Viễn** (`entitlements/{uid}.vipAll === true`).
