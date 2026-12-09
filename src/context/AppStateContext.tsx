import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  INITIAL_PROFILE,
  INITIAL_WORK_LOGS,
  INITIAL_PAYSLIPS,
  INITIAL_OCR_FIELDS,
  INITIAL_BHXH_2026,
  INITIAL_NOTIFICATIONS,
  INITIAL_LEAVES,
  INITIAL_EVIDENCE,
  WEEKLY_SHIFTS,
  ShiftActionState,
  WorkLogEntry,
  PayslipItem,
  OcrField,
  BhxhMonth,
  NotificationItem,
  LeaveRecord,
  EvidenceRecord,
} from '../data/mockData';

export interface RequestState {
  recipient: string;
  tone: 'Lịch sự, đầy đủ' | 'Ngắn gọn';
  sentDate: string;
  deadlineDate: string;
  daysLeft: number;
  status: 'Đang chờ phản hồi' | 'Đã phản hồi' | 'Đã trả bù';
  companyNote: string;
  includePay: boolean;
  includeBhxh: boolean;
}

interface AppContextValue {
  profile: typeof INITIAL_PROFILE;
  updateProfile: (patch: Partial<typeof INITIAL_PROFILE>) => void;
  hourlyRate: number;
  shiftActionState: ShiftActionState;
  setShiftActionState: (state: ShiftActionState) => void;
  endOtModalVisible: boolean;
  setEndOtModalVisible: (v: boolean) => void;
  workLogs: Record<string, WorkLogEntry>;
  saveWorkLog: (entry: WorkLogEntry) => void;
  deleteWorkLog: (dateKey: string) => void;
  novemberStats: {
    workDaysCount: number;
    totalOtHours: number;
    leaveDaysCount: number;
    estimatedSalary: number;
  };
  payslips: PayslipItem[];
  ocrFields: OcrField[];
  updateOcrField: (key: string, newValue: number) => void;
  bhxh2026: BhxhMonth[];
  updateBhxhMonth: (month: number, patch: Partial<BhxhMonth>) => void;
  notifications: NotificationItem[];
  markAllNotificationsRead: () => void;
  unreadCount: number;
  leaves: LeaveRecord[];
  addLeave: (record: Omit<LeaveRecord, 'id'>) => void;
  evidence: EvidenceRecord[];
  weeklyShifts: typeof WEEKLY_SHIFTS;
  swapWeeklyShift: (date: string, newShift: string, newTime: string) => void;
  requestState: RequestState;
  updateRequestState: (patch: Partial<RequestState>) => void;
  backupSelections: {
    workLogs: boolean;
    payslips: boolean;
    bhxh: boolean;
    evidence: boolean;
  };
  setBackupSelections: React.Dispatch<
    React.SetStateAction<{
      workLogs: boolean;
      payslips: boolean;
      bhxh: boolean;
      evidence: boolean;
    }>
  >;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  resetAllData: () => void;
}

const STORAGE_KEY = '@fairwork_app_state_v2';

const AppStateContext = createContext<AppContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [shiftActionState, setShiftActionState] = useState<ShiftActionState>('working');
  const [endOtModalVisible, setEndOtModalVisible] = useState(false);
  const [workLogs, setWorkLogs] = useState<Record<string, WorkLogEntry>>(INITIAL_WORK_LOGS);
  const [payslips, setPayslips] = useState<PayslipItem[]>(INITIAL_PAYSLIPS);
  const [ocrFields, setOcrFields] = useState<OcrField[]>(INITIAL_OCR_FIELDS);
  const [bhxh2026, setBhxh2026] = useState<BhxhMonth[]>(INITIAL_BHXH_2026);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [leaves, setLeaves] = useState<LeaveRecord[]>(INITIAL_LEAVES);
  const [evidence] = useState<EvidenceRecord[]>(INITIAL_EVIDENCE);
  const [weeklyShifts, setWeeklyShifts] = useState(WEEKLY_SHIFTS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [backupSelections, setBackupSelections] = useState({
    workLogs: true,
    payslips: true,
    bhxh: true,
    evidence: true,
  });
  const [requestState, setRequestState] = useState<RequestState>({
    recipient: 'Phòng Nhân sự · May Thành Phát',
    tone: 'Lịch sự, đầy đủ',
    sentDate: '21/11',
    deadlineDate: '28/11',
    daysLeft: 4,
    status: 'Đang chờ phản hồi',
    companyNote: '',
    includePay: true,
    includeBhxh: true,
  });

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        try {
          const parsed = JSON.parse(raw);
          if (parsed.profile) setProfile((p) => ({ ...p, ...parsed.profile }));
          if (parsed.workLogs) setWorkLogs(parsed.workLogs);
          if (parsed.requestState) setRequestState(parsed.requestState);
          if (parsed.shiftActionState) setShiftActionState(parsed.shiftActionState);
        } catch {
          // ignore malformed storage
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ profile, workLogs, requestState, shiftActionState })
    ).catch(() => {});
  }, [profile, workLogs, requestState, shiftActionState]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const hourlyRate = useMemo(() => {
    const denom = Math.max(1, profile.standardDays * profile.hoursPerDay);
    return Math.round(profile.baseSalary / denom);
  }, [profile.baseSalary, profile.standardDays, profile.hoursPerDay]);

  const novemberStats = useMemo(() => {
    const entries = Object.values(workLogs).filter((e) => e.dateKey.startsWith('2026-11'));
    const workDaysCount = entries.filter((e) => e.status === 'worked').length;
    const leaveDaysCount = entries.filter((e) => e.status === 'leave').length;
    const totalOtHours = entries.reduce((sum, e) => sum + e.otHours, 0);
    const regularPay = workDaysCount * profile.hoursPerDay * hourlyRate;
    const otPay = entries.reduce(
      (sum, e) => sum + e.otHours * hourlyRate * (e.otRate / 100),
      0
    );
    const estimatedSalary = Math.round(regularPay + otPay);
    return { workDaysCount, totalOtHours, leaveDaysCount, estimatedSalary };
  }, [workLogs, hourlyRate, profile.hoursPerDay]);

  const updateProfile = (patch: Partial<typeof INITIAL_PROFILE>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const saveWorkLog = (entry: WorkLogEntry) => {
    setWorkLogs((prev) => ({ ...prev, [entry.dateKey]: entry }));
    if (entry.dateKey === '2026-11-21' && entry.otHours > 0) {
      setShiftActionState('saved');
    }
  };

  const deleteWorkLog = (dateKey: string) => {
    setWorkLogs((prev) => {
      const next = { ...prev };
      delete next[dateKey];
      return next;
    });
  };

  const updateOcrField = (key: string, newValue: number) => {
    setOcrFields((prev) =>
      prev.map((f) => (f.key === key ? { ...f, value: newValue, lowConfidence: false } : f))
    );
  };

  const updateBhxhMonth = (month: number, patch: Partial<BhxhMonth>) => {
    setBhxh2026((prev) => prev.map((m) => (m.month === month ? { ...m, ...patch } : m)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const addLeave = (record: Omit<LeaveRecord, 'id'>) => {
    setLeaves((prev) => [{ ...record, id: `l_${Date.now()}` }, ...prev]);
  };

  const swapWeeklyShift = (date: string, newShift: string, newTime: string) => {
    setWeeklyShifts((prev) =>
      prev.map((s) => (s.date === date ? { ...s, shift: newShift, time: newTime, note: 'Đã cập nhật lịch ca' } : s))
    );
  };

  const updateRequestState = (patch: Partial<RequestState>) => {
    setRequestState((prev) => ({ ...prev, ...patch }));
  };

  const resetAllData = () => {
    setProfile(INITIAL_PROFILE);
    setWorkLogs(INITIAL_WORK_LOGS);
    setPayslips(INITIAL_PAYSLIPS);
    setOcrFields(INITIAL_OCR_FIELDS);
    setBhxh2026(INITIAL_BHXH_2026);
    setNotifications(INITIAL_NOTIFICATIONS);
    setLeaves(INITIAL_LEAVES);
    setWeeklyShifts(WEEKLY_SHIFTS);
    setShiftActionState('working');
    AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
    showToast('Đã đặt lại toàn bộ dữ liệu mẫu trên máy');
  };

  return (
    <AppStateContext.Provider
      value={{
        profile,
        updateProfile,
        hourlyRate,
        shiftActionState,
        setShiftActionState,
        endOtModalVisible,
        setEndOtModalVisible,
        workLogs,
        saveWorkLog,
        deleteWorkLog,
        novemberStats,
        payslips,
        ocrFields,
        updateOcrField,
        bhxh2026,
        updateBhxhMonth,
        notifications,
        markAllNotificationsRead,
        unreadCount,
        leaves,
        addLeave,
        evidence,
        weeklyShifts,
        swapWeeklyShift,
        requestState,
        updateRequestState,
        backupSelections,
        setBackupSelections,
        toastMessage,
        showToast,
        resetAllData,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
};
