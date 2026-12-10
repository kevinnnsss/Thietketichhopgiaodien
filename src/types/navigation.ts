import { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  HomeTab: undefined;
  CalendarTab: undefined;
  PayslipsTab: undefined;
  BhxhTab: undefined;
};

export type RootStackParamList = {
  // Tab Container (holds screens 10/10a/10b/12, 13, 17, 28)
  MainTabs: NavigatorScreenParams<TabParamList> | undefined;

  // Section 01 · Làm quen · Thiết lập lần đầu (01 - 08)
  Splash01: undefined;
  Welcome02: undefined;
  PhoneLogin03: undefined;
  OtpVerify04: { phone?: string } | undefined;
  PrivacyIntro05: undefined;
  SetupSalary06: undefined;
  SetupShift07: undefined;
  SetupOtRates08: undefined;

  // Section 02 · Hằng ngày · Ghi giờ công (09 - 16)
  LockReminder09: undefined;
  LogHours11: { dateKey?: string } | undefined;
  HomeSaved12: undefined;
  DayDetail14: { dateKey: string };
  Notifications15: undefined;
  AccountSettings16: undefined;

  // Section 03 · Phiếu lương · Đối chiếu (17 - 27)
  ScanFrame18: undefined;
  ScanDetected19: undefined;
  PayslipChecking20: undefined;
  ScanBlurry21: undefined;
  VerifyOcr22: undefined;
  EditOcrNumber23: { fieldKey?: string; label?: string; value?: string } | undefined;
  CompareResult24: { payslipId?: string } | undefined;
  WeekdayOtDetail25: undefined;
  SundayOtDetail26: undefined;
  PayslipMatched27: { monthLabel?: string } | undefined;

  // Section 04 · BHXH & Hành động (28 - 35)
  BhxhMonthDetail29: { month: number; year?: number };
  ActionSteps30: undefined;
  WriteRequest31: undefined;
  PreviewStatement32: undefined;
  RequestPrepared33: undefined;
  RequestTracker34: undefined;
  CompanyReply35: undefined;

  // Section 05 · Màn phụ (36 - 40)
  CalendarOct36: undefined;
  NotificationsRead37: undefined;
  WeekdayOtFull38: undefined;
  LegalArt98_39: undefined;
  PrivacyPolicy40: undefined;

  // Section 08 · FairWork · Lịch ca & tiện ích (41 - 48)
  UtilitiesHub41: undefined;
  WeeklyShift42: undefined;
  ShiftDetail43: { dayLabel?: string } | undefined;
  SwapShift44: undefined;
  ConfirmSwap45: { targetShift?: string; targetDay?: string } | undefined;
  OtOverview46: undefined;
  OtPlan47: undefined;
  LogReminderSetting48: undefined;

  // Section 09 · FairWork · Nghỉ phép & tổng kết (49 - 56)
  LeaveFund49: undefined;
  CreateLeave50: undefined;
  ReviewLeave51: { date?: string; type?: string; reason?: string } | undefined;
  LeaveSaved52: undefined;
  LeaveHistory53: undefined;
  LeaveDetail54: { leaveId?: string } | undefined;
  Holidays55: undefined;
  MonthlySummary56: undefined;

  // Section 10 · FairWork · Thu nhập & báo cáo (57 - 64)
  IncomeReport57: undefined;
  IncomeDetail58: undefined;
  Allowances59: undefined;
  AllowanceDetail60: { allowanceId?: string } | undefined;
  Deductions61: undefined;
  DeductionDetail62: { deductionId?: string } | undefined;
  PaydayEstimate63: undefined;
  ExportReport64: undefined;

  // Section 11 · FairWork · BHXH & bằng chứng (65 - 72)
  BhxhProfile65: undefined;
  InputBhxh66: undefined;
  CheckBhxhData67: undefined;
  SavedBhxh68: undefined;
  BhxhHistory69: undefined;
  MyEvidence70: undefined;
  EvidenceDetail71: { evidenceId?: string } | undefined;
  BhxhReminder72: undefined;

  // Section 12 · FairWork · Hồ sơ & hỗ trợ (73 - 80)
  RequestDossier73: undefined;
  DossierDetail74: undefined;
  FollowUpReminder75: undefined;
  BackpayReceived76: undefined;
  SupportCenter77: undefined;
  ReconcileGuide78: undefined;
  DataManagement79: undefined;
  ExportComplete80: undefined;

  // Section 13 · Cá nhân hóa & Hồ sơ (81 - 85)
  Profile81: undefined;
  EditProfile82: undefined;
  JobInfo83: undefined;
  PayCycle84: undefined;
  SalaryConfigSaved85: undefined;

  // Section 14 · Cài đặt nhắc nhở thông minh (86 - 90)
  ReminderSettings86: undefined;
  ClockInReminder87: undefined;
  ClockOutReminder88: undefined;
  PaydayReminder89: undefined;
  BhxhCheckReminder90: undefined;

  // Section 15 · Tra cứu cá nhân (91 - 95)
  PersonalSearch91: undefined;
  SearchFilter92: undefined;
  SearchResults93: { query?: string; category?: string } | undefined;
  WorkRecordDetail94: { dateKey?: string } | undefined;
  SalaryRecordDetail95: { payslipId?: string } | undefined;

  // Section 16 · Sao lưu & Khôi phục ngoại tuyến (96 - 100)
  BackupData96: undefined;
  SelectBackupData97: undefined;
  PreviewBackup98: undefined;
  RestoreData99: undefined;
  RestoreComplete100: undefined;

  // Interactive Screen Directory (for quick access to all 100 screens)
  ScreenDirectory: undefined;
};

export interface ScreenCatalogItem {
  code: string;
  route: keyof RootStackParamList;
  params?: Record<string, unknown>;
  title: string;
  section: string;
}

export const SCREEN_CATALOG: ScreenCatalogItem[] = [
  { code: '01', route: 'Splash01', title: 'Splash', section: '01 · Làm quen & Thiết lập' },
  { code: '02', route: 'Welcome02', title: 'Chào mừng', section: '01 · Làm quen & Thiết lập' },
  { code: '03', route: 'PhoneLogin03', title: 'Đăng nhập · Số điện thoại', section: '01 · Làm quen & Thiết lập' },
  { code: '04', route: 'OtpVerify04', title: 'Đăng nhập · Mã OTP', section: '01 · Làm quen & Thiết lập' },
  { code: '05', route: 'PrivacyIntro05', title: 'Quyền riêng tư', section: '01 · Làm quen & Thiết lập' },
  { code: '06', route: 'SetupSalary06', title: 'Thiết lập · Lương', section: '01 · Làm quen & Thiết lập' },
  { code: '07', route: 'SetupShift07', title: 'Thiết lập · Ca làm', section: '01 · Làm quen & Thiết lập' },
  { code: '08', route: 'SetupOtRates08', title: 'Thiết lập · Hệ số tăng ca', section: '01 · Làm quen & Thiết lập' },

  { code: '09', route: 'LockReminder09', title: 'Nhắc ghi giờ · Màn hình khoá', section: '02 · Hằng ngày & Ghi giờ' },
  { code: '10', route: 'MainTabs', params: { screen: 'HomeTab' }, title: 'Trang chủ (4 trạng thái Vào/Ra/Tăng ca/Lưu)', section: '02 · Hằng ngày & Ghi giờ' },
  { code: '11', route: 'LogHours11', title: 'Ghi giờ tay (bảng trượt)', section: '02 · Hằng ngày & Ghi giờ' },
  { code: '12', route: 'HomeSaved12', title: 'Trang chủ · Đã lưu giờ', section: '02 · Hằng ngày & Ghi giờ' },
  { code: '13', route: 'MainTabs', params: { screen: 'CalendarTab' }, title: 'Lịch ngày công', section: '02 · Hằng ngày & Ghi giờ' },
  { code: '14', route: 'DayDetail14', params: { dateKey: '2026-11-21' }, title: 'Chi tiết ngày công', section: '02 · Hằng ngày & Ghi giờ' },
  { code: '15', route: 'Notifications15', title: 'Thông báo', section: '02 · Hằng ngày & Ghi giờ' },
  { code: '16', route: 'AccountSettings16', title: 'Tài khoản & cài đặt', section: '02 · Hằng ngày & Ghi giờ' },

  { code: '17', route: 'MainTabs', params: { screen: 'PayslipsTab' }, title: 'Phiếu lương · Danh sách', section: '03 · Phiếu lương & Đối chiếu' },
  { code: '18', route: 'ScanFrame18', title: 'Chụp phiếu lương · Căn khung', section: '03 · Phiếu lương & Đối chiếu' },
  { code: '19', route: 'ScanDetected19', title: 'Chụp phiếu lương · Đã nhận diện', section: '03 · Phiếu lương & Đối chiếu' },
  { code: '20', route: 'PayslipChecking20', title: 'Phiếu lương · Đang đối chiếu', section: '03 · Phiếu lương & Đối chiếu' },
  { code: '21', route: 'ScanBlurry21', title: 'Phiếu lương · Ảnh bị mờ', section: '03 · Phiếu lương & Đối chiếu' },
  { code: '22', route: 'VerifyOcr22', title: 'Kiểm tra số đã đọc', section: '03 · Phiếu lương & Đối chiếu' },
  { code: '23', route: 'EditOcrNumber23', title: 'Sửa số đã đọc', section: '03 · Phiếu lương & Đối chiếu' },
  { code: '24', route: 'CompareResult24', title: 'Kết quả đối chiếu', section: '03 · Phiếu lương & Đối chiếu' },
  { code: '25', route: 'WeekdayOtDetail25', title: 'Chi tiết · Tăng ca ngày thường', section: '03 · Phiếu lương & Đối chiếu' },
  { code: '26', route: 'SundayOtDetail26', title: 'Chi tiết · Tăng ca Chủ nhật', section: '03 · Phiếu lương & Đối chiếu' },
  { code: '27', route: 'PayslipMatched27', title: 'Phiếu lương · Tháng 9 khớp', section: '03 · Phiếu lương & Đối chiếu' },

  { code: '28', route: 'MainTabs', params: { screen: 'BhxhTab' }, title: 'Bảo hiểm xã hội', section: '04 · BHXH & Hành động' },
  { code: '29', route: 'BhxhMonthDetail29', params: { month: 6, year: 2026 }, title: 'BHXH · Chi tiết tháng', section: '04 · BHXH & Hành động' },
  { code: '30', route: 'ActionSteps30', title: 'Cách xử lý từng bước', section: '04 · BHXH & Hành động' },
  { code: '31', route: 'WriteRequest31', title: 'Soạn đề nghị', section: '04 · BHXH & Hành động' },
  { code: '32', route: 'PreviewStatement32', title: 'Xem trước bảng đối chiếu', section: '04 · BHXH & Hành động' },
  { code: '33', route: 'RequestPrepared33', title: 'Đã chuẩn bị xong', section: '04 · BHXH & Hành động' },
  { code: '34', route: 'RequestTracker34', title: 'Theo dõi đề nghị', section: '04 · BHXH & Hành động' },
  { code: '35', route: 'CompanyReply35', title: 'Ghi phản hồi của công ty', section: '04 · BHXH & Hành động' },

  { code: '36', route: 'CalendarOct36', title: 'Lịch ngày công · Tháng 10', section: '05 · Màn phụ' },
  { code: '37', route: 'NotificationsRead37', title: 'Thông báo · Đã đọc hết', section: '05 · Màn phụ' },
  { code: '38', route: 'WeekdayOtFull38', title: 'Chi tiết · Tăng ca ngày thường · Đủ 12 ngày', section: '05 · Màn phụ' },
  { code: '39', route: 'LegalArt98_39', title: 'Căn cứ pháp lý · Điều 98', section: '05 · Màn phụ' },
  { code: '40', route: 'PrivacyPolicy40', title: 'Chính sách quyền riêng tư', section: '05 · Màn phụ' },

  { code: '41', route: 'UtilitiesHub41', title: 'Trung tâm tiện ích', section: '08 · Lịch ca & Tiện ích' },
  { code: '42', route: 'WeeklyShift42', title: 'Lịch ca tuần', section: '08 · Lịch ca & Tiện ích' },
  { code: '43', route: 'ShiftDetail43', title: 'Chi tiết ca làm', section: '08 · Lịch ca & Tiện ích' },
  { code: '44', route: 'SwapShift44', title: 'Đổi lịch ca', section: '08 · Lịch ca & Tiện ích' },
  { code: '45', route: 'ConfirmSwap45', title: 'Xác nhận đổi ca', section: '08 · Lịch ca & Tiện ích' },
  { code: '46', route: 'OtOverview46', title: 'Tổng quan tăng ca', section: '08 · Lịch ca & Tiện ích' },
  { code: '47', route: 'OtPlan47', title: 'Kế hoạch tăng ca', section: '08 · Lịch ca & Tiện ích' },
  { code: '48', route: 'LogReminderSetting48', title: 'Nhắc ghi giờ', section: '08 · Lịch ca & Tiện ích' },

  { code: '49', route: 'LeaveFund49', title: 'Quỹ nghỉ phép', section: '09 · Nghỉ phép & Tổng kết' },
  { code: '50', route: 'CreateLeave50', title: 'Tạo ngày nghỉ', section: '09 · Nghỉ phép & Tổng kết' },
  { code: '51', route: 'ReviewLeave51', title: 'Xem lại ngày nghỉ', section: '09 · Nghỉ phép & Tổng kết' },
  { code: '52', route: 'LeaveSaved52', title: 'Đã lưu ngày nghỉ', section: '09 · Nghỉ phép & Tổng kết' },
  { code: '53', route: 'LeaveHistory53', title: 'Lịch sử nghỉ phép', section: '09 · Nghỉ phép & Tổng kết' },
  { code: '54', route: 'LeaveDetail54', title: 'Chi tiết ngày nghỉ', section: '09 · Nghỉ phép & Tổng kết' },
  { code: '55', route: 'Holidays55', title: 'Ngày lễ và lịch nghỉ', section: '09 · Nghỉ phép & Tổng kết' },
  { code: '56', route: 'MonthlySummary56', title: 'Tổng kết tháng', section: '09 · Nghỉ phép & Tổng kết' },

  { code: '57', route: 'IncomeReport57', title: 'Báo cáo thu nhập', section: '10 · Thu nhập & Báo cáo' },
  { code: '58', route: 'IncomeDetail58', title: 'Chi tiết thu nhập', section: '10 · Thu nhập & Báo cáo' },
  { code: '59', route: 'Allowances59', title: 'Phụ cấp của tôi', section: '10 · Thu nhập & Báo cáo' },
  { code: '60', route: 'AllowanceDetail60', title: 'Chi tiết phụ cấp', section: '10 · Thu nhập & Báo cáo' },
  { code: '61', route: 'Deductions61', title: 'Khoản khấu trừ', section: '10 · Thu nhập & Báo cáo' },
  { code: '62', route: 'DeductionDetail62', title: 'Chi tiết khấu trừ', section: '10 · Thu nhập & Báo cáo' },
  { code: '63', route: 'PaydayEstimate63', title: 'Ước tính kỳ lương', section: '10 · Thu nhập & Báo cáo' },
  { code: '64', route: 'ExportReport64', title: 'Xuất báo cáo', section: '10 · Thu nhập & Báo cáo' },

  { code: '65', route: 'BhxhProfile65', title: 'Hồ sơ BHXH', section: '11 · BHXH & Bằng chứng' },
  { code: '66', route: 'InputBhxh66', title: 'Nhập quá trình BHXH', section: '11 · BHXH & Bằng chứng' },
  { code: '67', route: 'CheckBhxhData67', title: 'Kiểm tra dữ liệu BHXH', section: '11 · BHXH & Bằng chứng' },
  { code: '68', route: 'SavedBhxh68', title: 'Đã lưu quá trình BHXH', section: '11 · BHXH & Bằng chứng' },
  { code: '69', route: 'BhxhHistory69', title: 'Lịch sử đóng BHXH', section: '11 · BHXH & Bằng chứng' },
  { code: '70', route: 'MyEvidence70', title: 'Bằng chứng của tôi', section: '11 · BHXH & Bằng chứng' },
  { code: '71', route: 'EvidenceDetail71', title: 'Chi tiết bằng chứng', section: '11 · BHXH & Bằng chứng' },
  { code: '72', route: 'BhxhReminder72', title: 'Nhắc kiểm tra BHXH', section: '11 · BHXH & Bằng chứng' },

  { code: '73', route: 'RequestDossier73', title: 'Hồ sơ đề nghị', section: '12 · Hồ sơ & Hỗ trợ' },
  { code: '74', route: 'DossierDetail74', title: 'Chi tiết hồ sơ', section: '12 · Hồ sơ & Hỗ trợ' },
  { code: '75', route: 'FollowUpReminder75', title: 'Nhắc theo dõi đề nghị', section: '12 · Hồ sơ & Hỗ trợ' },
  { code: '76', route: 'BackpayReceived76', title: 'Đã nhận khoản trả bù', section: '12 · Hồ sơ & Hỗ trợ' },
  { code: '77', route: 'SupportCenter77', title: 'Trung tâm hỗ trợ', section: '12 · Hồ sơ & Hỗ trợ' },
  { code: '78', route: 'ReconcileGuide78', title: 'Hướng dẫn đối chiếu', section: '12 · Hồ sơ & Hỗ trợ' },
  { code: '79', route: 'DataManagement79', title: 'Quản lý dữ liệu', section: '12 · Hồ sơ & Hỗ trợ' },
  { code: '80', route: 'ExportComplete80', title: 'Xuất dữ liệu hoàn tất', section: '12 · Hồ sơ & Hỗ trợ' },

  { code: '81', route: 'Profile81', title: 'Hồ sơ cá nhân', section: '13 · Cá nhân hóa & Hồ sơ' },
  { code: '82', route: 'EditProfile82', title: 'Sửa hồ sơ cá nhân', section: '13 · Cá nhân hóa & Hồ sơ' },
  { code: '83', route: 'JobInfo83', title: 'Thông tin công việc', section: '13 · Cá nhân hóa & Hồ sơ' },
  { code: '84', route: 'PayCycle84', title: 'Chu kỳ & ngày nhận lương', section: '13 · Cá nhân hóa & Hồ sơ' },
  { code: '85', route: 'SalaryConfigSaved85', title: 'Lưu thiết lập lương', section: '13 · Cá nhân hóa & Hồ sơ' },

  { code: '86', route: 'ReminderSettings86', title: 'Cài đặt nhắc nhở', section: '14 · Nhắc nhở thông minh' },
  { code: '87', route: 'ClockInReminder87', title: 'Nhắc vào ca', section: '14 · Nhắc nhở thông minh' },
  { code: '88', route: 'ClockOutReminder88', title: 'Nhắc tan ca & tăng ca', section: '14 · Nhắc nhở thông minh' },
  { code: '89', route: 'PaydayReminder89', title: 'Nhắc ngày nhận lương', section: '14 · Nhắc nhở thông minh' },
  { code: '90', route: 'BhxhCheckReminder90', title: 'Nhắc đối chiếu BHXH', section: '14 · Nhắc nhở thông minh' },

  { code: '91', route: 'PersonalSearch91', title: 'Tra cứu cá nhân', section: '15 · Tra cứu cá nhân' },
  { code: '92', route: 'SearchFilter92', title: 'Bộ lọc tra cứu', section: '15 · Tra cứu cá nhân' },
  { code: '93', route: 'SearchResults93', title: 'Kết quả tra cứu', section: '15 · Tra cứu cá nhân' },
  { code: '94', route: 'WorkRecordDetail94', title: 'Chi tiết bản ghi công', section: '15 · Tra cứu cá nhân' },
  { code: '95', route: 'SalaryRecordDetail95', title: 'Chi tiết bản ghi lương', section: '15 · Tra cứu cá nhân' },

  { code: '96', route: 'BackupData96', title: 'Sao lưu dữ liệu', section: '16 · Sao lưu & Khôi phục' },
  { code: '97', route: 'SelectBackupData97', title: 'Chọn dữ liệu sao lưu', section: '16 · Sao lưu & Khôi phục' },
  { code: '98', route: 'PreviewBackup98', title: 'Xem trước bản sao lưu', section: '16 · Sao lưu & Khôi phục' },
  { code: '99', route: 'RestoreData99', title: 'Khôi phục dữ liệu', section: '16 · Sao lưu & Khôi phục' },
  { code: '100', route: 'RestoreComplete100', title: 'Khôi phục hoàn tất', section: '16 · Sao lưu & Khôi phục' },
];
