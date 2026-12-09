import React, { useMemo, useState } from 'react';
import { View, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Search,
  SlidersHorizontal,
  ChevronRight,
  Clock,
  Receipt,
  Check,
  Database,
  Lock,
  Upload,
} from 'lucide-react-native';
import { RootStackParamList } from '../types/navigation';
import { Colors, Radius, Typography } from '../theme/tokens';
import {
  AppButton,
  AppText,
  BrandSwitch,
  Card,
  InfoBanner,
  ScreenContainer,
  ScreenHeader,
  StatusBadge,
} from '../components/Primitives';
import { useAppState } from '../context/AppStateContext';
import { formatVND } from '../data/mockData';

// 91 · Tra cứu cá nhân
export const PersonalSearch91: React.FC<NativeStackScreenProps<RootStackParamList, 'PersonalSearch91'>> = ({
  navigation,
}) => {
  const [query, setQuery] = useState('');
  const quickKeywords = ['Tăng ca 3 giờ', 'Tháng 10/2026', 'BHXH tháng 06', 'Chủ nhật 200%'];

  return (
    <ScreenContainer
      header={
        <ScreenHeader
          title="Tra cứu cá nhân"
          onBack={() => navigation.goBack()}
          badgeText="91/100"
          rightElement={
            <TouchableOpacity onPress={() => navigation.navigate('SearchFilter92')} style={styles.iconCircle}>
              <SlidersHorizontal size={18} color={Colors.ink} />
            </TouchableOpacity>
          }
        />
      }
      footer={
        <AppButton
          label="Tìm kiếm"
          onPress={() => navigation.navigate('SearchResults93', { query })}
        />
      }
    >
      <View style={styles.searchWrap}>
        <Search size={18} color={Colors.ink3} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Tìm ngày công, phiếu lương, tháng BHXH..."
          placeholderTextColor={Colors.ink3}
          style={styles.searchInput}
        />
      </View>

      <AppText variant="overline" color={Colors.ink3}>GỢI Ý TRA CỨU NHANH</AppText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {quickKeywords.map((kw) => (
          <TouchableOpacity
            key={kw}
            onPress={() => navigation.navigate('SearchResults93', { query: kw })}
            style={styles.chip}
          >
            <AppText variant="subhead" color={Colors.ink}>{kw}</AppText>
          </TouchableOpacity>
        ))}
      </View>

      <Card onPress={() => navigation.navigate('SearchResults93', { category: 'Tất cả' })} style={styles.navRow}>
        <Clock size={20} color={Colors.primary} />
        <View style={{ flex: 1 }}>
          <AppText variant="headline" style={{ fontSize: 15 }}>Xem toàn bộ bản ghi gần đây</AppText>
          <AppText variant="footnote" color={Colors.ink3}>18 ngày công · 6 phiếu lương · 3 bằng chứng</AppText>
        </View>
        <ChevronRight size={18} color={Colors.ink3} />
      </Card>
    </ScreenContainer>
  );
};

// 92 · Bộ lọc tra cứu
export const SearchFilter92: React.FC<NativeStackScreenProps<RootStackParamList, 'SearchFilter92'>> = ({
  navigation,
}) => {
  const [category, setCategory] = useState<'Tất cả' | 'Ngày công' | 'Phiếu lương' | 'BHXH'>('Tất cả');
  const [onlyIssue, setOnlyIssue] = useState(false);

  return (
    <ScreenContainer
      header={<ScreenHeader title="Bộ lọc tra cứu" onBack={() => navigation.goBack()} badgeText="92/100" />}
      footer={
        <AppButton
          label="Áp dụng bộ lọc"
          onPress={() => navigation.navigate('SearchResults93', { category })}
        />
      }
    >
      <AppText variant="headline">Loại dữ liệu</AppText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {(['Tất cả', 'Ngày công', 'Phiếu lương', 'BHXH'] as const).map((c) => (
          <TouchableOpacity
            key={c}
            onPress={() => setCategory(c)}
            style={[styles.chip, category === c && styles.chipActive]}
          >
            <AppText variant="headline" color={category === c ? '#FFFFFF' : Colors.ink} style={{ fontSize: 14 }}>
              {c}
            </AppText>
          </TouchableOpacity>
        ))}
      </View>

      <Card style={styles.kvRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline" style={{ fontSize: 15 }}>Chỉ hiện khoản có chênh lệch</AppText>
          <AppText variant="footnote" color={Colors.ink3}>Lọc nhanh ngày thiếu giờ hoặc tháng chưa đóng BHXH</AppText>
        </View>
        <BrandSwitch value={onlyIssue} onValueChange={setOnlyIssue} />
      </Card>
    </ScreenContainer>
  );
};

// 93 · Kết quả tra cứu
export const SearchResults93: React.FC<NativeStackScreenProps<RootStackParamList, 'SearchResults93'>> = ({
  navigation,
  route,
}) => {
  const { query = '', category = 'Tất cả' } = route.params || {};
  const { workLogs, payslips } = useAppState();

  const logMatches = useMemo(() => {
    const arr = Object.values(workLogs).filter((l) => l.otHours > 0 || l.status === 'leave');
    if (!query) return arr.slice(0, 4);
    const q = query.toLowerCase();
    return arr.filter((l) => l.dayLabel.toLowerCase().includes(q) || (l.note || '').toLowerCase().includes(q)).slice(0, 4);
  }, [workLogs, query]);

  return (
    <ScreenContainer
      header={<ScreenHeader title="Kết quả tra cứu" onBack={() => navigation.goBack()} badgeText="93/100" />}
    >
      <AppText variant="footnote" color={Colors.ink3}>
        Lọc: {category} {query ? `· “${query}”` : ''}
      </AppText>

      <AppText variant="overline" color={Colors.ink3}>NHẬT KÝ NGÀY CÔNG</AppText>
      {logMatches.map((l) => (
        <Card
          key={l.dateKey}
          onPress={() => navigation.navigate('WorkRecordDetail94', { dateKey: l.dateKey })}
          style={styles.navRow}
        >
          <Clock size={18} color={Colors.primary} />
          <View style={{ flex: 1 }}>
            <AppText variant="headline" style={{ fontSize: 15 }}>{l.dayLabel}</AppText>
            <AppText variant="footnote" color={Colors.ink3}>
              {l.status === 'leave' ? 'Nghỉ phép năm' : `${l.regularHours}h chính · +${l.otHours}h tăng ca`}
            </AppText>
          </View>
          <ChevronRight size={18} color={Colors.ink3} />
        </Card>
      ))}

      <AppText variant="overline" color={Colors.ink3}>PHIẾU LƯƠNG ĐÃ ĐỐI CHIẾU</AppText>
      {payslips.slice(0, 3).map((p) => (
        <Card
          key={p.id}
          onPress={() => navigation.navigate('SalaryRecordDetail95', { payslipId: p.id })}
          style={styles.navRow}
        >
          <Receipt size={18} color={p.status === 'mismatch' ? Colors.warn : Colors.success} />
          <View style={{ flex: 1 }}>
            <AppText variant="headline" style={{ fontSize: 15 }}>{p.monthLabel}</AppText>
            <AppText variant="footnote" color={Colors.ink3}>Thực lãnh {formatVND(p.netPay)}</AppText>
          </View>
          <StatusBadge label={p.status === 'mismatch' ? 'Chênh lệch' : 'Khớp'} tone={p.status === 'mismatch' ? 'warn' : 'success'} />
        </Card>
      ))}
    </ScreenContainer>
  );
};

// 94 · Chi tiết bản ghi công
export const WorkRecordDetail94: React.FC<NativeStackScreenProps<RootStackParamList, 'WorkRecordDetail94'>> = ({
  navigation,
  route,
}) => {
  const { workLogs, hourlyRate } = useAppState();
  const dateKey = route.params?.dateKey || '2026-11-19';
  const entry = workLogs[dateKey] || workLogs['2026-11-21'];
  const otPay = Math.round((entry?.otHours || 0) * hourlyRate * ((entry?.otRate || 150) / 100));

  return (
    <ScreenContainer
      header={<ScreenHeader title="Chi tiết bản ghi công" onBack={() => navigation.goBack()} badgeText="94/100" />}
      footer={<AppButton label="Mở chi tiết ngày trên lịch" onPress={() => navigation.navigate('DayDetail14', { dateKey })} />}
    >
      <Card style={{ gap: 10 }}>
        <StatusBadge label={entry?.otHours ? `Tăng ca +${entry.otHours}h` : 'Ca chuẩn'} tone="brand" />
        <AppText variant="title2">{entry?.dayLabel}</AppText>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Khung giờ</AppText>
          <AppText variant="headline">{entry?.startTime} – {entry?.endTime}</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Tiền tăng ca ước tính</AppText>
          <AppText variant="headline" color={Colors.primary}>{formatVND(otPay)}</AppText>
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 95 · Chi tiết bản ghi lương
export const SalaryRecordDetail95: React.FC<NativeStackScreenProps<RootStackParamList, 'SalaryRecordDetail95'>> = ({
  navigation,
  route,
}) => {
  const { payslips } = useAppState();
  const p = payslips.find((x) => x.id === route.params?.payslipId) || payslips[0];

  return (
    <ScreenContainer
      header={<ScreenHeader title="Chi tiết bản ghi lương" onBack={() => navigation.goBack()} badgeText="95/100" />}
      footer={
        <AppButton
          label={p.status === 'mismatch' ? 'Mở kết quả đối chiếu' : 'Xem phiếu lương chi tiết'}
          onPress={() =>
            p.status === 'mismatch'
              ? navigation.navigate('CompareResult24', { payslipId: p.id })
              : navigation.navigate('PayslipMatched27', { monthLabel: p.monthLabel })
          }
        />
      }
    >
      <Card style={{ gap: 10 }}>
        <StatusBadge label={p.statusText} tone={p.status === 'mismatch' ? 'warn' : 'success'} />
        <AppText variant="title2">{p.monthLabel}</AppText>
        <AppText variant="display" color={Colors.primary}>{formatVND(p.netPay)}</AppText>
        <AppText variant="subhead" color={Colors.ink2}>
          Bản ghi lưu ngoại tuyến · Tổ may 3 · Cty TNHH May Thành Phát
        </AppText>
      </Card>
    </ScreenContainer>
  );
};

// 96 · Sao lưu dữ liệu
export const BackupData96: React.FC<NativeStackScreenProps<RootStackParamList, 'BackupData96'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Sao lưu dữ liệu" onBack={() => navigation.goBack()} badgeText="96/100" />}
      footer={
        <View style={{ gap: 8 }}>
          <AppButton label="Chọn dữ liệu sao lưu" onPress={() => navigation.navigate('SelectBackupData97')} />
          <AppButton label="Khôi phục từ tệp có sẵn" variant="secondary" onPress={() => navigation.navigate('RestoreData99')} />
        </View>
      }
    >
      <Card tone="brand" style={{ gap: 6 }}>
        <AppText variant="subhead" color="rgba(255,255,255,0.85)">Bảo mật ngoại tuyến</AppText>
        <AppText variant="title2" color="#FFFFFF">Mã hóa AES-256 trên máy</AppText>
        <AppText variant="footnote" color="rgba(255,255,255,0.85)">
          Tạo file dự phòng để mang theo khi đổi điện thoại mới, không tải lên máy chủ ngoài.
        </AppText>
      </Card>
      <InfoBanner text="Bản sao lưu gần nhất: 21/11/2026 · 1,8 MB (gồm giờ công, 10 phiếu lương và ảnh chứng từ)." />
    </ScreenContainer>
  );
};

// 97 · Chọn dữ liệu sao lưu
export const SelectBackupData97: React.FC<NativeStackScreenProps<RootStackParamList, 'SelectBackupData97'>> = ({
  navigation,
}) => {
  const { backupSelections, setBackupSelections } = useAppState();
  const rows: Array<{ key: keyof typeof backupSelections; label: string; desc: string }> = [
    { key: 'workLogs', label: 'Nhật ký giờ công & tăng ca', desc: '18 ngày tháng 11 + lịch sử tháng 10' },
    { key: 'payslips', label: 'Phiếu lương & kết quả đối chiếu', desc: '10 kỳ lương năm 2026' },
    { key: 'bhxh', label: 'Quá trình BHXH (VssID)', desc: '44 tháng ghi nhận & đối soát' },
    { key: 'evidence', label: 'Ảnh bảng chấm công & đơn đề nghị', desc: '3 bộ tài liệu PDF + ảnh' },
  ];

  return (
    <ScreenContainer
      header={<ScreenHeader title="Chọn dữ liệu sao lưu" onBack={() => navigation.goBack()} badgeText="97/100" />}
      footer={<AppButton label="Xem trước bản sao lưu" onPress={() => navigation.navigate('PreviewBackup98')} />}
    >
      <Card style={{ gap: 10 }}>
        {rows.map((r, idx) => (
          <View key={r.key}>
            <View style={styles.kvRow}>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <AppText variant="headline" style={{ fontSize: 15 }}>{r.label}</AppText>
                <AppText variant="footnote" color={Colors.ink3}>{r.desc}</AppText>
              </View>
              <BrandSwitch
                value={backupSelections[r.key]}
                onValueChange={(v) => setBackupSelections((p) => ({ ...p, [r.key]: v }))}
              />
            </View>
            {idx < rows.length - 1 && <View style={[styles.divider, { marginTop: 10 }]} />}
          </View>
        ))}
      </Card>
    </ScreenContainer>
  );
};

// 98 · Xem trước bản sao lưu
export const PreviewBackup98: React.FC<NativeStackScreenProps<RootStackParamList, 'PreviewBackup98'>> = ({
  navigation,
}) => {
  const { backupSelections, showToast } = useAppState();
  const count = Object.values(backupSelections).filter(Boolean).length;

  return (
    <ScreenContainer
      header={<ScreenHeader title="Xem trước bản sao lưu" onBack={() => navigation.goBack()} badgeText="98/100" />}
      footer={
        <AppButton
          label="Tạo tệp sao lưu ngay"
          icon={<Upload size={18} color="#FFFFFF" />}
          onPress={() => {
            showToast('Đã xuất file FairWork_Backup_2026_11.fwbackup');
            navigation.navigate('ExportComplete80');
          }}
        />
      }
    >
      <Card style={{ gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Lock size={20} color={Colors.primary} />
          <AppText variant="headline">FairWork_Backup_2026_11.fwbackup</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Số nhóm dữ liệu đã chọn</AppText>
          <AppText variant="headline">{count} / 4 nhóm</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Dung lượng ước tính</AppText>
          <AppText variant="headline">{(count * 0.45).toFixed(2)} MB</AppText>
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 99 · Khôi phục dữ liệu
export const RestoreData99: React.FC<NativeStackScreenProps<RootStackParamList, 'RestoreData99'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Khôi phục dữ liệu" onBack={() => navigation.goBack()} badgeText="99/100" />}
      footer={<AppButton label="Khôi phục bản gần nhất" onPress={() => navigation.replace('RestoreComplete100')} />}
    >
      <Card style={{ gap: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Database size={20} color={Colors.primary} />
          <AppText variant="headline">FairWork_Backup_2026_11.fwbackup</AppText>
        </View>
        <AppText variant="footnote" color={Colors.ink3}>
          Tạo ngày 21/11/2026 · 18 ngày công · 10 phiếu lương · 44 tháng BHXH
        </AppText>
      </Card>
      <InfoBanner text="Khôi phục sẽ nhập lại toàn bộ lịch sử công lương và giữ nguyên thiết lập hiện tại." />
    </ScreenContainer>
  );
};

// 100 · Khôi phục hoàn tất
export const RestoreComplete100: React.FC<NativeStackScreenProps<RootStackParamList, 'RestoreComplete100'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Khôi phục hoàn tất" onBack={() => navigation.goBack()} badgeText="100/100" />}
      footer={<AppButton label="Về Trang chủ FairWork" onPress={() => navigation.navigate('MainTabs', { initialTab: 'HomeTab' })} />}
    >
      <Card tone="soft" style={{ alignItems: 'center', paddingVertical: 32, gap: 10 }}>
        <View style={styles.circleCheck}>
          <Check size={28} color="#FFFFFF" strokeWidth={2.5} />
        </View>
        <AppText variant="title2" color={Colors.primary}>Đã khôi phục toàn bộ dữ liệu</AppText>
        <AppText variant="subhead" color={Colors.ink2} align="center">
          Toàn bộ giờ công, phiếu lương đối chiếu, sổ BHXH và hồ sơ đề nghị của anh Kevin đã sẵn sàng trên máy.
        </AppText>
      </Card>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    height: 52,
  },
  searchInput: {
    flex: 1,
    fontFamily: Typography.body.fontFamily,
    fontSize: 15,
    color: Colors.ink,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.line,
    backgroundColor: Colors.surface,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  navRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  kvRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  divider: { height: 1, backgroundColor: Colors.line },
  circleCheck: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
