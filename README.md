# FairTime — React Native (Expo) UI Implementation

Ứng dụng di động **FairTime** (*Đúng giờ công · Đủ tiền lương*) được triển khai bằng **React Native + Expo (TypeScript)** bám sát thiết kế từ file Figma `FairTimeApp01.fig` (**80/80 màn hình hoàn chỉnh** + bộ Design System `Hệ thống thiết kế`).

---

## 1. Hướng dẫn chạy dự án

```bash
cd FairTimeApp
npm install
npx expo start
```

* **Trên điện thoại thật (iOS / Android):** Cài ứng dụng **Expo Go**, quét mã QR hiển thị trên terminal.
* **Trên trình duyệt (Web Preview):** Nhấn phím `w` trong terminal hoặc chạy `npx expo start --web`.

---

## 2. Cấu trúc thư mục (`Code Structure`)

```text
FairTimeApp/
├── App.tsx                             # Entry point, font Be Vietnam Pro & responsive mobile frame
├── assets/svg/                         # Official FairTime SVG logo assets exported from Figma
└── src/
    ├── theme/tokens.ts                 # 21 biến màu, typography scale, spacing (8pt grid), radii
    ├── types/navigation.ts             # Typed React Navigation routes + catalog 80 màn hình
    ├── data/mockData.ts                # Dữ liệu mẫu thực tế (lịch tháng 10–11, 10 phiếu lương, VssID 44 tháng)
    ├── context/AppStateContext.tsx     # State toàn cục + AsyncStorage persistence (chấm công, sửa OCR, BHXH, đơn đề nghị)
    ├── components/
    │   ├── FairTimeLogo.tsx            # Vector SVG logo chuẩn Figma (react-native-svg)
    │   └── Primitives.tsx              # UI Kit: AppButton, StatusBadge, Card, ScreenHeader, PickerSheetModal, ConfirmModal...
    ├── navigation/
    │   └── AppNavigator.tsx            # Bottom Tabs (4 tab) + Native Stack (80 màn hình + Directory)
    └── screens/
        ├── OnboardingScreens.tsx       # Màn 01–08 & 40 (Splash, Welcome, Phone/OTP, Privacy, Salary/Shift/OT Setup)
        ├── DailyLogScreens.tsx         # Màn 09–16 & 36–37 (Lock Reminder, Home, Log Hours, Calendar, Day Detail, Notifications, Settings)
        ├── PayslipScreens.tsx          # Màn 17–27 & 38–39 (Payslips, Camera Scan, OCR Verify/Edit, Compare 269.231đ, Art. 98)
        ├── BhxhActionScreens.tsx       # Màn 28–35 (BHXH 40/44 tháng, Month Detail, 3 Steps, Write Request, PDF Preview, Tracker)
        ├── ShiftUtilitiesScreens.tsx   # Màn 41–48 (Utilities Hub, Weekly Shift, Swap Shift, OT Overview/Plan, Reminders)
        ├── LeaveSummaryScreens.tsx     # Màn 49–56 (Leave Fund, Create/Review/Save Leave, History, Holidays, Monthly Summary)
        ├── IncomeReportScreens.tsx     # Màn 57–64 (Income Report/Detail, Allowances, Deductions, Payday Estimate, Export)
        ├── BhxhEvidenceScreens.tsx     # Màn 65–72 (BHXH Profile, Input VssID, Check/Save, History, Evidence Locker)
        └── DossierSupportScreens.tsx   # Màn 73–80 + ScreenDirectory (Dossier, Follow-up, Backpay, Support, Guide, Data Mgmt)
```

---

## 3. Tính năng tương tác nổi bật

* **Tính lương & hệ số tự động (Điều 98 BLLĐ 2019):** Thay đổi lương cơ bản, ngày công chuẩn hoặc giờ tăng ca sẽ cập nhật ngay lương giờ (`26.923đ/h`), tổng lương tạm tính trên Trang chủ và báo cáo thu nhập.
* **Chấm công nhanh (`11 · Ghi giờ hôm nay`):** Chuyển đổi Ca ngày / Ca đêm, tăng giảm giờ tăng ca (`- / +`), đính kèm ảnh chấm công và lưu xuống `AsyncStorage`.
* **Quét & sửa số phiếu lương (`18–26`):** Khung camera căn phiếu lương, nhận diện 10 dòng OCR với cảnh báo dòng mờ (viền cam), sửa số trực tiếp và đối chiếu ra khoản chênh lệch `269.231đ`.
* **Đối soát BHXH & Soạn đề nghị (`28–35`):** Lưới 12 tháng VssID (2023–2026), cảnh báo 3 tháng chưa nộp (`1.764.000đ`), chọn giọng văn soạn đề nghị Nhân sự và xem trước bảng đối chiếu PDF 2 trang.
* **Khả năng tiếp cận (Accessibility):** Tích hợp **Chế độ chữ lớn (+18%)** trong phần Tài khoản & Cài đặt.
* **Bản đồ 80 màn hình (`ScreenDirectory`):** Có thể mở từ Trang chủ hoặc Trung tâm Tiện ích để duyệt và nhảy trực tiếp tới bất kỳ màn hình nào từ `01` đến `80`.
