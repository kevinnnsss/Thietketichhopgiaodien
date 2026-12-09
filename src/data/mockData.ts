export type ShiftActionState = 'not_started' | 'working' | 'overtime' | 'saved';

export interface WorkLogEntry {
  dateKey: string; // YYYY-MM-DD
  dayLabel: string;
  shiftType: 'Ca ngày' | 'Ca đêm';
  startTime: string;
  endTime: string;
  breakMinutes: number;
  regularHours: number;
  otHours: number;
  otRate: number; // 150, 200, 300
  status: 'worked' | 'leave' | 'off';
  note?: string;
  photoCount?: number;
  loggedAt?: string;
}

export interface PayslipItem {
  id: string;
  monthCode: string; // T10, T09...
  monthLabel: string; // Tháng 10/2026
  year: number;
  netPay: number;
  status: 'mismatch' | 'matched' | 'compensated';
  statusText: string;
  discrepancyAmount?: number;
}

export interface OcrField {
  key: string;
  group: 'THU NHẬP' | 'KHẤU TRỪ';
  label: string;
  value: number;
  unit: 'ngày' | 'giờ' | 'đ';
  lowConfidence?: boolean;
  hint?: string;
}

export interface BhxhMonth {
  month: number;
  shortLabel: string; // T1..T12
  status: 'paid' | 'unpaid' | 'pending' | 'upcoming';
  deductedAmount: number;
  recordedAmount: number;
  companyShare: number;
}

export interface NotificationItem {
  id: string;
  group: 'HÔM NAY' | 'HÔM QUA' | 'TUẦN TRƯỚC';
  title: string;
  body: string;
  time: string;
  tone: 'warn' | 'danger' | 'primary' | 'success';
  unread: boolean;
  targetRoute?: string;
}

export interface LeaveRecord {
  id: string;
  dateRange: string;
  days: number;
  type: 'Phép năm' | 'Nghỉ ốm' | 'Việc riêng';
  status: 'Đã duyệt' | 'Tự ghi nhận';
  note: string;
}

export interface EvidenceRecord {
  id: string;
  title: string;
  category: 'Ảnh chấm công' | 'Phiếu lương' | 'Bảng đối chiếu';
  date: string;
  summary: string;
}

export const formatVND = (amount: number, withSign = false): string => {
  const abs = Math.round(Math.abs(amount));
  const formatted = abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  if (withSign) {
    return `${amount >= 0 ? '+' : '-'}${formatted}đ`;
  }
  return `${amount < 0 ? '-' : ''}${formatted}đ`;
};

export const INITIAL_PROFILE = {
  fullName: 'Kevin De Bruyne',
  shortName: 'anh Kevin',
  initials: 'KD',
  employeeCode: 'TP-03127',
  team: 'Tổ may 3',
  company: 'Cty TNHH May Thành Phát',
  phone: '0912 345 678',
  baseSalary: 5600000,
  standardDays: 26,
  hoursPerDay: 8,
  paydayDay: 5,
  cutoffDay: 30,
  shiftType: 'Ca ngày' as 'Ca ngày' | 'Ca đêm' | 'Xoay ca',
  shiftStart: '07:30',
  shiftEnd: '16:30',
  breakLabel: '11:30 – 12:30 · không tính lương',
  breakMinutes: 60,
  workDays: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
  otWeekdayRate: 150,
  otSundayRate: 200,
  otHolidayRate: 300,
  nightBonusRate: 30,
  remindClockInEnabled: true,
  remindClockInTime: '07:15',
  remindLogEnabled: true,
  remindLogTime: '17:02',
  remindPayslipEnabled: true,
  remindPayslipDay: 5,
  remindBhxhEnabled: true,
  remindBhxhDay: 20,
  vssidConnected: true,
  encryptedBackup: true,
  largeTextMode: false,
};

export const INITIAL_WORK_LOGS: Record<string, WorkLogEntry> = {
  '2026-11-02': { dateKey: '2026-11-02', dayLabel: 'Thứ Hai, 02/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '16:30', breakMinutes: 60, regularHours: 8, otHours: 0, otRate: 150, status: 'worked', loggedAt: '16:35' },
  '2026-11-03': { dateKey: '2026-11-03', dayLabel: 'Thứ Ba, 03/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '18:30', breakMinutes: 60, regularHours: 8, otHours: 2, otRate: 150, status: 'worked', loggedAt: '18:34' },
  '2026-11-04': { dateKey: '2026-11-04', dayLabel: 'Thứ Tư, 04/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '16:30', breakMinutes: 60, regularHours: 8, otHours: 0, otRate: 150, status: 'worked', loggedAt: '16:32' },
  '2026-11-05': { dateKey: '2026-11-05', dayLabel: 'Thứ Năm, 05/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '18:30', breakMinutes: 60, regularHours: 8, otHours: 2, otRate: 150, status: 'worked', loggedAt: '18:40' },
  '2026-11-06': { dateKey: '2026-11-06', dayLabel: 'Thứ Sáu, 06/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '16:30', breakMinutes: 60, regularHours: 8, otHours: 0, otRate: 150, status: 'worked', loggedAt: '16:36' },
  '2026-11-07': { dateKey: '2026-11-07', dayLabel: 'Thứ Bảy, 07/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '16:30', breakMinutes: 60, regularHours: 8, otHours: 0, otRate: 150, status: 'worked', loggedAt: '16:40' },
  '2026-11-09': { dateKey: '2026-11-09', dayLabel: 'Thứ Hai, 09/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '16:30', breakMinutes: 60, regularHours: 8, otHours: 0, otRate: 150, status: 'worked', loggedAt: '16:31' },
  '2026-11-10': { dateKey: '2026-11-10', dayLabel: 'Thứ Ba, 10/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '16:30', breakMinutes: 60, regularHours: 0, otHours: 0, otRate: 150, status: 'leave', note: 'Nghỉ phép năm có hưởng lương' },
  '2026-11-11': { dateKey: '2026-11-11', dayLabel: 'Thứ Tư, 11/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '16:30', breakMinutes: 60, regularHours: 8, otHours: 0, otRate: 150, status: 'worked', loggedAt: '16:35' },
  '2026-11-12': { dateKey: '2026-11-12', dayLabel: 'Thứ Năm, 12/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '19:30', breakMinutes: 60, regularHours: 8, otHours: 3, otRate: 150, status: 'worked', note: 'Đơn hàng gấp chuyền may 3', photoCount: 1, loggedAt: '19:32' },
  '2026-11-13': { dateKey: '2026-11-13', dayLabel: 'Thứ Sáu, 13/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '16:30', breakMinutes: 60, regularHours: 8, otHours: 0, otRate: 150, status: 'worked', loggedAt: '16:33' },
  '2026-11-14': { dateKey: '2026-11-14', dayLabel: 'Thứ Bảy, 14/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '16:30', breakMinutes: 60, regularHours: 8, otHours: 0, otRate: 150, status: 'worked', loggedAt: '16:35' },
  '2026-11-16': { dateKey: '2026-11-16', dayLabel: 'Thứ Hai, 16/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '16:30', breakMinutes: 60, regularHours: 8, otHours: 0, otRate: 150, status: 'worked', loggedAt: '16:34' },
  '2026-11-17': { dateKey: '2026-11-17', dayLabel: 'Thứ Ba, 17/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '18:30', breakMinutes: 60, regularHours: 8, otHours: 2, otRate: 150, status: 'worked', loggedAt: '18:31' },
  '2026-11-18': { dateKey: '2026-11-18', dayLabel: 'Thứ Tư, 18/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '16:30', breakMinutes: 60, regularHours: 8, otHours: 0, otRate: 150, status: 'worked', loggedAt: '16:35' },
  '2026-11-19': { dateKey: '2026-11-19', dayLabel: 'Thứ Năm, 19/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '19:30', breakMinutes: 60, regularHours: 8, otHours: 3, otRate: 150, status: 'worked', photoCount: 1, loggedAt: '19:34' },
  '2026-11-20': { dateKey: '2026-11-20', dayLabel: 'Thứ Sáu, 20/11', shiftType: 'Ca ngày', startTime: '07:30', endTime: '16:30', breakMinutes: 60, regularHours: 8, otHours: 0, otRate: 150, status: 'worked', loggedAt: '16:38' },
  '2026-11-21': {
    dateKey: '2026-11-21',
    dayLabel: 'Thứ Bảy, 21/11',
    shiftType: 'Ca ngày',
    startTime: '07:30',
    endTime: '16:30',
    breakMinutes: 60,
    regularHours: 8,
    otHours: 0,
    otRate: 150,
    status: 'worked',
    note: 'Tăng ca theo lệnh tổ trưởng, đơn hàng gấp',
    photoCount: 1,
    loggedAt: '16:42',
  },
};

export const INITIAL_PAYSLIPS: PayslipItem[] = [
  { id: 't10', monthCode: 'T10', monthLabel: 'Tháng 10/2026', year: 2026, netPay: 6685077, status: 'mismatch', statusText: 'Có thể thiếu 269.231đ', discrepancyAmount: 269231 },
  { id: 't09', monthCode: 'T09', monthLabel: 'Tháng 09/2026', year: 2026, netPay: 6512308, status: 'matched', statusText: 'Khớp' },
  { id: 't08', monthCode: 'T08', monthLabel: 'Tháng 08/2026', year: 2026, netPay: 6430769, status: 'matched', statusText: 'Khớp' },
  { id: 't07', monthCode: 'T07', monthLabel: 'Tháng 07/2026', year: 2026, netPay: 6596154, status: 'compensated', statusText: 'Đã được trả bù 80.769đ' },
  { id: 't06', monthCode: 'T06', monthLabel: 'Tháng 06/2026', year: 2026, netPay: 6350000, status: 'matched', statusText: 'Khớp' },
  { id: 't05', monthCode: 'T05', monthLabel: 'Tháng 05/2026', year: 2026, netPay: 6410000, status: 'matched', statusText: 'Khớp' },
];

export const INITIAL_OCR_FIELDS: OcrField[] = [
  { key: 'workdays', group: 'THU NHẬP', label: 'Ngày công thực tế', value: 26, unit: 'ngày' },
  { key: 'base_pay', group: 'THU NHẬP', label: 'Lương ngày công', value: 5600000, unit: 'đ' },
  { key: 'weekday_ot_hours', group: 'THU NHẬP', label: 'Giờ tăng ca ngày thường', value: 26, unit: 'giờ' },
  { key: 'weekday_ot_pay', group: 'THU NHẬP', label: 'Tiền tăng ca ngày thường', value: 1050000, unit: 'đ' },
  { key: 'sunday_ot_hours', group: 'THU NHẬP', label: 'Giờ tăng ca Chủ nhật', value: 8, unit: 'giờ' },
  {
    key: 'sunday_ot_pay',
    group: 'THU NHẬP',
    label: 'Tiền tăng ca Chủ nhật',
    value: 323077,
    unit: 'đ',
    lowConfidence: true,
    hint: 'Chữ số thứ hai bị mờ, bạn xem lại giúp nhé',
  },
  { key: 'attendance_allowance', group: 'THU NHẬP', label: 'Phụ cấp chuyên cần', value: 300000, unit: 'đ' },
  { key: 'bhxh_deduction', group: 'KHẤU TRỪ', label: 'BHXH 8% · BHYT 1,5% · BHTN 1%', value: -588000, unit: 'đ' },
  { key: 'net_pay', group: 'KHẤU TRỪ', label: 'Thực lãnh', value: 6685077, unit: 'đ' },
];

export const INITIAL_BHXH_2026: BhxhMonth[] = [
  { month: 1, shortLabel: 'T1', status: 'paid', deductedAmount: 588000, recordedAmount: 588000, companyShare: 1204000 },
  { month: 2, shortLabel: 'T2', status: 'paid', deductedAmount: 588000, recordedAmount: 588000, companyShare: 1204000 },
  { month: 3, shortLabel: 'T3', status: 'paid', deductedAmount: 588000, recordedAmount: 588000, companyShare: 1204000 },
  { month: 4, shortLabel: 'T4', status: 'paid', deductedAmount: 588000, recordedAmount: 588000, companyShare: 1204000 },
  { month: 5, shortLabel: 'T5', status: 'paid', deductedAmount: 588000, recordedAmount: 588000, companyShare: 1204000 },
  { month: 6, shortLabel: 'T6', status: 'unpaid', deductedAmount: 588000, recordedAmount: 0, companyShare: 1204000 },
  { month: 7, shortLabel: 'T7', status: 'unpaid', deductedAmount: 588000, recordedAmount: 0, companyShare: 1204000 },
  { month: 8, shortLabel: 'T8', status: 'unpaid', deductedAmount: 588000, recordedAmount: 0, companyShare: 1204000 },
  { month: 9, shortLabel: 'T9', status: 'paid', deductedAmount: 588000, recordedAmount: 588000, companyShare: 1204000 },
  { month: 10, shortLabel: 'T10', status: 'pending', deductedAmount: 588000, recordedAmount: 0, companyShare: 1204000 },
  { month: 11, shortLabel: 'T11', status: 'upcoming', deductedAmount: 0, recordedAmount: 0, companyShare: 0 },
  { month: 12, shortLabel: 'T12', status: 'upcoming', deductedAmount: 0, recordedAmount: 0, companyShare: 0 },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    group: 'HÔM NAY',
    title: 'Tan ca rồi, hôm nay có tăng ca không?',
    body: 'Ghi giờ ngay để cuối tháng đối chiếu chính xác.',
    time: '17:02',
    tone: 'warn',
    unread: true,
    targetRoute: 'LogHours11',
  },
  {
    id: 'n2',
    group: 'HÔM QUA',
    title: 'Phiếu lương tháng 10 có 2 khoản chưa khớp',
    body: 'Có thể bạn bị thiếu 269.231đ tiền tăng ca.',
    time: '20:14',
    tone: 'warn',
    unread: true,
    targetRoute: 'CompareResult24',
  },
  {
    id: 'n3',
    group: 'HÔM QUA',
    title: 'VssID vừa cập nhật dữ liệu',
    body: '3 tháng (06 đến 08/2026) công ty chưa nộp BHXH.',
    time: '08:30',
    tone: 'danger',
    unread: false,
    targetRoute: 'BhxhTab',
  },
  {
    id: 'n4',
    group: 'TUẦN TRƯỚC',
    title: 'Còn 14 ngày đến kỳ nhận lương',
    body: 'Nhận lương xong nhớ chụp phiếu lương nhé.',
    time: 'Thứ Hai',
    tone: 'primary',
    unread: false,
    targetRoute: 'ScanFrame18',
  },
  {
    id: 'n5',
    group: 'TUẦN TRƯỚC',
    title: 'Phiếu lương tháng 9 đã khớp',
    body: 'Các khoản tăng ca và bảo hiểm đều đúng.',
    time: '12/10',
    tone: 'success',
    unread: false,
    targetRoute: 'PayslipMatched27',
  },
];

export const INITIAL_LEAVES: LeaveRecord[] = [
  { id: 'l1', dateRange: '10/11/2026', days: 1, type: 'Phép năm', status: 'Đã duyệt', note: 'Việc gia đình · hưởng 100% lương' },
  { id: 'l2', dateRange: '14/09 – 15/09/2026', days: 2, type: 'Phép năm', status: 'Đã duyệt', note: 'Về quê thăm gia đình' },
  { id: 'l3', dateRange: '03/07 – 06/07/2026', days: 4, type: 'Phép năm', status: 'Đã duyệt', note: 'Nghỉ hè theo đợt xưởng' },
];

export const INITIAL_ALLOWANCES = [
  { id: 'a1', name: 'Phụ cấp chuyên cần', amount: 300000, condition: 'Đủ 26 ngày công chuẩn, đi đúng giờ' },
  { id: 'a2', name: 'Phụ cấp xăng xe & nhà trọ', amount: 450000, condition: 'Áp dụng cố định hằng tháng' },
  { id: 'a3', name: 'Phụ cấp cơm ca tăng ca', amount: 25000, condition: 'Mỗi ngày tăng ca từ 2 giờ trở lên' },
];

export const INITIAL_DEDUCTIONS = [
  { id: 'd1', name: 'Bảo hiểm xã hội (BHXH)', rate: '8%', amount: 448000, base: 'Lương đóng BHXH 5.600.000đ' },
  { id: 'd2', name: 'Bảo hiểm y tế (BHYT)', rate: '1,5%', amount: 84000, base: 'Lương đóng BHXH 5.600.000đ' },
  { id: 'd3', name: 'Bảo hiểm thất nghiệp (BHTN)', rate: '1%', amount: 56000, base: 'Lương đóng BHXH 5.600.000đ' },
  { id: 'd4', name: 'Đoàn phí công đoàn', rate: '1%', amount: 56000, base: 'Theo quy định công đoàn cơ sở' },
];

export const INITIAL_EVIDENCE: EvidenceRecord[] = [
  { id: 'e1', title: 'Ảnh bảng chấm công tổ may 3 (12 ngày)', category: 'Ảnh chấm công', date: '21/11/2026', summary: 'Ảnh chụp bảng ký tăng ca có chữ ký tổ trưởng' },
  { id: 'e2', title: 'Phiếu lương giấy tháng 10/2026', category: 'Phiếu lương', date: '05/11/2026', summary: 'Bản chụp nhiệt rõ nét, đã OCR 10 dòng' },
  { id: 'e3', title: 'Bảng đối chiếu tiền lương tháng 10', category: 'Bảng đối chiếu', date: '21/11/2026', summary: 'PDF 2 trang · chênh lệch 269.231đ theo Điều 98' },
];

export const WEEKLY_SHIFTS = [
  { day: 'Thứ Hai', date: '23/11', shift: 'Ca ngày', time: '07:30 – 16:30', note: 'Chuyền may 3 · Bình thường' },
  { day: 'Thứ Ba', date: '24/11', shift: 'Ca ngày', time: '07:30 – 16:30', note: 'Dự kiến tăng ca 2 giờ' },
  { day: 'Thứ Tư', date: '25/11', shift: 'Ca ngày', time: '07:30 – 16:30', note: 'Chuyền may 3 · Bình thường' },
  { day: 'Thứ Năm', date: '26/11', shift: 'Ca ngày', time: '07:30 – 16:30', note: 'Dự kiến tăng ca 2 giờ' },
  { day: 'Thứ Sáu', date: '27/11', shift: 'Ca ngày', time: '07:30 – 16:30', note: 'Kiểm tra chất lượng lô mới' },
  { day: 'Thứ Bảy', date: '28/11', shift: 'Ca ngày', time: '07:30 – 16:30', note: 'Làm đủ 8 giờ chính' },
  { day: 'Chủ nhật', date: '29/11', shift: 'Nghỉ tuần', time: 'Nghỉ cả ngày', note: 'Nếu đi làm tính tối thiểu 200%' },
];
