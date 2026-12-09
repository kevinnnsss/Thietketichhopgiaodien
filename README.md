# FairWork — React Native (Expo) UI Implementation

Ứng dụng di động **FairWork** (*Đúng giờ công · Đủ tiền lương*) được triển khai bằng **React Native + Expo (TypeScript)** bám sát bản thiết kế mới nhất **`FairWorkApp.fig`** (**100/100 màn hình hoàn chỉnh** + Design System `Hệ thống thiết kế`).

---

## 1. Hướng dẫn chạy dự án

```bash
cd FairTimeApp
npm install
npx expo start
```

* **Mở trực tiếp file `index.html` (không cần mở PowerShell):** Nhấp đúp file [`index.html`](./index.html) ngay ở thư mục gốc `FairTimeApp/` để mở bằng Chrome / Edge là chạy ngay (hoặc mở `index.html` bên ngoài nếu tải toàn bộ thư mục). Để đóng gói lại bản tĩnh mới nhất sau khi sửa code, chạy `npm run build:web`.
* **Trên điện thoại thật (iOS / Android):** Cài ứng dụng **Expo Go**, quét mã QR hiển thị trên terminal.
* **Trên trình duyệt qua dev server:** Nhấn phím `w` trong terminal hoặc chạy `npx expo start --web`.

---

## 2. Những điểm cập nhật mới theo `FairWorkApp.fig`

1. **Đổi thương hiệu & nhân vật mẫu:** Cập nhật toàn bộ từ `FairTime` → **`FairWork`** và nhân vật mẫu **`Kevin De Bruyne`** (`TP-03127`, `Tổ may 3 · Cty TNHH May Thành Phát`).
2. **Thanh Bottom Tab Bar 5 vị trí với nút tròn trung tâm 4 trạng thái:**
   * `10a · Vào ca` (nút tròn xanh ngọc `#0D5C48`)
   * `10 · Ra ca` (nút tròn viền xanh ngọc)
   * `10b · Tăng ca` (nút tròn vàng cam `#C26A0A` đếm giờ tăng ca)
   * `12 · Đã lưu` (nút tròn xanh nhạt `#E0F0E7` xác nhận đã lưu giờ + cộng lương tạm tính `4.267.308đ`)
3. **Sửa lỗi kích thước Bottom Sheet (`O05`) & tối ưu 3 thẻ thống kê:**
   * Giới hạn chiều rộng modal chọn ngày công chuẩn (`maxWidth: 420`) để không bị phóng to toàn màn hình trên Web.
   * Tăng kích thước & độ rõ của 3 thẻ thống kê trên màn hình `Ngày công` và `Phiếu lương`.
4. **Mở rộng đủ 100 màn hình (`01–100`):** Bổ sung đầy đủ các cụm mới `81–100` (Hồ sơ & kỳ lương, Cài đặt nhắc nhở thông minh, Tra cứu cá nhân, Sao lưu & khôi phục ngoại tuyến).

---

## 3. Cấu trúc thư mục (`Code Structure`)

```text
FairTimeApp/
├── App.tsx
├── assets/svg/
└── src/
    ├── theme/tokens.ts                        # 21 biến màu, Be Vietnam Pro, 8pt grid, radii
    ├── types/navigation.ts                    # Typed routes + catalog 100 màn hình (01–100)
    ├── data/mockData.ts                       # Dữ liệu mẫu (Kevin De Bruyne, 10 phiếu lương, VssID 44 tháng)
    ├── context/AppStateContext.tsx            # State toàn cục + AsyncStorage + 4 trạng thái chấm công
    ├── components/
    │   ├── FairTimeLogo.tsx                   # Vector SVG logo chuẩn Figma
    │   └── Primitives.tsx                     # UI Kit + FairWorkTabBar 5 vị trí + EndOvertimeModal
    ├── navigation/
    │   └── AppNavigator.tsx                   # 4 Bottom Tabs + Native Stack (100 màn hình + Directory)
    └── screens/
        ├── OnboardingScreens.tsx              # 01–08 & 40
        ├── DailyLogScreens.tsx                # 09–16 & 36–37 (gồm 10a, 10, 10b, 11b, 12)
        ├── PayslipScreens.tsx                 # 17–27 & 38–39
        ├── BhxhActionScreens.tsx              # 28–35
        ├── ShiftUtilitiesScreens.tsx          # 41–48
        ├── LeaveSummaryScreens.tsx            # 49–56
        ├── IncomeReportScreens.tsx            # 57–64
        ├── BhxhEvidenceScreens.tsx            # 65–72
        ├── DossierSupportScreens.tsx          # 73–80 + ScreenDirectory (100 màn hình)
        ├── PersonalizationReminderScreens.tsx # 81–90 (Hồ sơ, Kỳ lương, Nhắc nhở)
        └── SearchBackupScreens.tsx            # 91–100 (Tra cứu cá nhân, Sao lưu & Khôi phục)
```
