import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChevronRight, Share2, FileText } from 'lucide-react-native';
import { RootStackParamList } from '../types/navigation';
import { Colors, Radius } from '../theme/tokens';
import {
  AppButton,
  AppText,
  BottomTabBarInline,
  Card,
  InfoBanner,
  ScreenContainer,
  ScreenHeader,
  StatusBadge,
} from '../components/Primitives';
import { useAppState } from '../context/AppStateContext';
import { INITIAL_ALLOWANCES, INITIAL_DEDUCTIONS, formatVND } from '../data/mockData';

// 57 · Báo cáo thu nhập
export const IncomeReport57: React.FC<NativeStackScreenProps<RootStackParamList, 'IncomeReport57'>> = ({
  navigation,
}) => {
  const { novemberStats, profile } = useAppState();
  const regularHours = novemberStats.workDaysCount * profile.hoursPerDay;
  const totalHours = regularHours + novemberStats.totalOtHours;

  return (
    <ScreenContainer
      header={<ScreenHeader title="FairWork" onBack={() => navigation.goBack()} badgeText="57/100" />}
      footer={
        <View>
          <View style={{ paddingHorizontal: 20, paddingBottom: 12 }}>
            <AppButton label="Xuất báo cáo" onPress={() => navigation.navigate('ExportReport64')} />
          </View>
          <BottomTabBarInline
            active="PayslipsTab"
            onSelect={(tab) => navigation.navigate('MainTabs', { initialTab: tab })}
          />
        </View>
      }
    >
      <View style={{ gap: 4 }}>
        <AppText variant="overline" color={Colors.primary}>THÁNG 11 · ĐẾN NGÀY 21/11</AppText>
        <AppText variant="title1">Báo cáo thu nhập</AppText>
      </View>

      <Card tone="brand" style={{ gap: 6 }}>
        <AppText variant="subhead" color="rgba(255,255,255,0.85)">Lương theo giờ công đã ghi</AppText>
        <AppText variant="display" color="#FFFFFF" style={{ fontSize: 32 }}>
          {formatVND(novemberStats.estimatedSalary)}
        </AppText>
        <AppText variant="footnote" color="rgba(255,255,255,0.85)">
          Chưa gồm phụ cấp và các khoản khấu trừ
        </AppText>
      </Card>

      <Card style={{ gap: 10 }}>
        <AppText variant="title3">{totalHours} giờ đã ghi</AppText>
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: `${Math.min(100, Math.round((regularHours / Math.max(1, totalHours)) * 100))}%` }]} />
        </View>
        <AppText variant="footnote" color={Colors.ink2}>
          {regularHours} giờ chính · {novemberStats.totalOtHours} giờ tăng ca
        </AppText>
      </Card>

      <Card onPress={() => navigation.navigate('IncomeDetail58')} style={styles.navRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Chi tiết thu nhập</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Cách tính theo từng loại giờ</AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>

      <Card onPress={() => navigation.navigate('Allowances59')} style={styles.navRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Phụ cấp & khấu trừ</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Kiểm tra thiết lập cá nhân</AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>

      <Card onPress={() => navigation.navigate('PaydayEstimate63')} style={styles.navRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Ước tính cuối kỳ</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Nếu đủ 26 ngày công chuẩn</AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>
    </ScreenContainer>
  );
};

// 58 · Chi tiết thu nhập
export const IncomeDetail58: React.FC<NativeStackScreenProps<RootStackParamList, 'IncomeDetail58'>> = ({
  navigation,
}) => {
  const { novemberStats, hourlyRate, profile } = useAppState();
  const regularPay = novemberStats.workDaysCount * profile.hoursPerDay * hourlyRate;
  const otPay = Math.round(novemberStats.totalOtHours * hourlyRate * 1.5);

  return (
    <ScreenContainer
      header={<ScreenHeader title="Chi tiết thu nhập" onBack={() => navigation.goBack()} badgeText="58/80" />}
    >
      <Card style={{ gap: 12 }}>
        <AppText variant="headline">Phân tích theo loại giờ (Tháng 11)</AppText>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>
            Giờ chính ({novemberStats.workDaysCount * profile.hoursPerDay}h × {formatVND(hourlyRate)})
          </AppText>
          <AppText variant="headline">{formatVND(regularPay)}</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>
            Tăng ca 150% ({novemberStats.totalOtHours}h)
          </AppText>
          <AppText variant="headline">{formatVND(otPay)}</AppText>
        </View>
        <View style={styles.divider} />
        <View style={styles.kvRow}>
          <AppText variant="headline">Tạm tính đến 21/11</AppText>
          <AppText variant="title3" color={Colors.primary}>{formatVND(regularPay + otPay)}</AppText>
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 59 · Phụ cấp của tôi
export const Allowances59: React.FC<NativeStackScreenProps<RootStackParamList, 'Allowances59'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Phụ cấp của tôi" onBack={() => navigation.goBack()} badgeText="59/80" />}
      footer={<AppButton label="Xem khoản khấu trừ" variant="secondary" onPress={() => navigation.navigate('Deductions61')} />}
    >
      {INITIAL_ALLOWANCES.map((a) => (
        <Card
          key={a.id}
          onPress={() => navigation.navigate('AllowanceDetail60', { allowanceId: a.id })}
          style={styles.navRow}
        >
          <View style={{ flex: 1 }}>
            <AppText variant="headline" style={{ fontSize: 15 }}>{a.name}</AppText>
            <AppText variant="footnote" color={Colors.ink3}>{a.condition}</AppText>
          </View>
          <AppText variant="headline" color={Colors.success}>{formatVND(a.amount)}</AppText>
          <ChevronRight size={18} color={Colors.ink3} />
        </Card>
      ))}
    </ScreenContainer>
  );
};

// 60 · Chi tiết phụ cấp
export const AllowanceDetail60: React.FC<NativeStackScreenProps<RootStackParamList, 'AllowanceDetail60'>> = ({
  navigation,
  route,
}) => {
  const item = INITIAL_ALLOWANCES.find((a) => a.id === route.params?.allowanceId) || INITIAL_ALLOWANCES[0];
  return (
    <ScreenContainer
      header={<ScreenHeader title="Chi tiết phụ cấp" onBack={() => navigation.goBack()} badgeText="60/80" />}
    >
      <Card style={{ gap: 10 }}>
        <StatusBadge label="Đang áp dụng" tone="success" />
        <AppText variant="title2">{item.name}</AppText>
        <AppText variant="display" color={Colors.primary}>{formatVND(item.amount)}</AppText>
        <AppText variant="subhead" color={Colors.ink2}>Điều kiện hưởng: {item.condition}</AppText>
      </Card>
    </ScreenContainer>
  );
};

// 61 · Khoản khấu trừ
export const Deductions61: React.FC<NativeStackScreenProps<RootStackParamList, 'Deductions61'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Khoản khấu trừ" onBack={() => navigation.goBack()} badgeText="61/80" />}
    >
      <InfoBanner text="Tổng phần người lao động đóng bảo hiểm bắt buộc là 10,5% trên mức lương đóng BHXH." />
      {INITIAL_DEDUCTIONS.map((d) => (
        <Card
          key={d.id}
          onPress={() => navigation.navigate('DeductionDetail62', { deductionId: d.id })}
          style={styles.navRow}
        >
          <View style={{ flex: 1 }}>
            <AppText variant="headline" style={{ fontSize: 15 }}>{d.name}</AppText>
            <AppText variant="footnote" color={Colors.ink3}>Mức {d.rate} · {d.base}</AppText>
          </View>
          <AppText variant="headline" color={Colors.danger}>-{formatVND(d.amount)}</AppText>
          <ChevronRight size={18} color={Colors.ink3} />
        </Card>
      ))}
    </ScreenContainer>
  );
};

// 62 · Chi tiết khấu trừ
export const DeductionDetail62: React.FC<NativeStackScreenProps<RootStackParamList, 'DeductionDetail62'>> = ({
  navigation,
  route,
}) => {
  const item = INITIAL_DEDUCTIONS.find((d) => d.id === route.params?.deductionId) || INITIAL_DEDUCTIONS[0];
  return (
    <ScreenContainer
      header={<ScreenHeader title="Chi tiết khấu trừ" onBack={() => navigation.goBack()} badgeText="62/80" />}
    >
      <Card style={{ gap: 10 }}>
        <AppText variant="title2">{item.name}</AppText>
        <AppText variant="display" color={Colors.danger}>-{formatVND(item.amount)}</AppText>
        <AppText variant="subhead" color={Colors.ink2}>Tỉ lệ trích: {item.rate}</AppText>
        <AppText variant="footnote" color={Colors.ink3}>{item.base}</AppText>
      </Card>
    </ScreenContainer>
  );
};

// 63 · Ước tính kỳ lương
export const PaydayEstimate63: React.FC<NativeStackScreenProps<RootStackParamList, 'PaydayEstimate63'>> = ({
  navigation,
}) => {
  const { profile, hourlyRate, novemberStats } = useAppState();
  const baseFull = profile.baseSalary;
  const otEstimated = Math.round((novemberStats.totalOtHours + 8) * hourlyRate * 1.5);
  const allowances = 750000;
  const deductions = 588000;
  const netEst = baseFull + otEstimated + allowances - deductions;

  return (
    <ScreenContainer
      header={<ScreenHeader title="Ước tính kỳ lương" onBack={() => navigation.goBack()} badgeText="63/80" />}
    >
      <Card tone="brand" style={{ gap: 6 }}>
        <AppText variant="subhead" color="rgba(255,255,255,0.8)">Dự kiến nhận ngày 05/12/2026</AppText>
        <AppText variant="display" color="#FFFFFF">{formatVND(netEst)}</AppText>
        <AppText variant="footnote" color="rgba(255,255,255,0.85)">Nếu đi đủ 26 ngày công chuẩn</AppText>
      </Card>
      <Card style={{ gap: 10 }}>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Lương cơ bản (26 ngày)</AppText>
          <AppText variant="headline">{formatVND(baseFull)}</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Tăng ca dự kiến</AppText>
          <AppText variant="headline">+{formatVND(otEstimated)}</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Phụ cấp chuyên cần & xăng xe</AppText>
          <AppText variant="headline">+{formatVND(allowances)}</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>BHXH · BHYT · BHTN (10,5%)</AppText>
          <AppText variant="headline" color={Colors.danger}>-{formatVND(deductions)}</AppText>
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 64 · Xuất báo cáo
export const ExportReport64: React.FC<NativeStackScreenProps<RootStackParamList, 'ExportReport64'>> = ({
  navigation,
}) => {
  const { showToast } = useAppState();
  const [format, setFormat] = useState<'PDF' | 'Excel (CSV)'>('PDF');

  return (
    <ScreenContainer
      header={<ScreenHeader title="Xuất báo cáo" onBack={() => navigation.goBack()} badgeText="64/80" />}
      footer={
        <AppButton
          label={`Xuất file ${format}`}
          icon={<Share2 size={18} color="#FFFFFF" />}
          onPress={() => {
            showToast(`Đã tạo báo cáo thu nhập dạng ${format}`);
            navigation.navigate('ExportComplete80');
          }}
        />
      }
    >
      <AppText variant="title2">Chọn định dạng báo cáo</AppText>
      {(['PDF', 'Excel (CSV)'] as const).map((f) => (
        <Card
          key={f}
          onPress={() => setFormat(f)}
          style={format === f ? { borderWidth: 1.5, borderColor: Colors.primary, backgroundColor: Colors.primarySoft } : undefined}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <FileText size={20} color={Colors.primary} />
            <View style={{ flex: 1 }}>
              <AppText variant="headline">{f}</AppText>
              <AppText variant="footnote" color={Colors.ink2}>
                {f === 'PDF' ? 'Dễ đọc, gửi trực tiếp qua Zalo cho Nhân sự' : 'Mở được bằng Excel / Google Sheets'}
              </AppText>
            </View>
          </View>
        </Card>
      ))}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  navRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  barTrack: { height: 10, borderRadius: 5, backgroundColor: Colors.primarySoft, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: Colors.primary, borderRadius: 5 },
  kvRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  divider: { height: 1, backgroundColor: Colors.line },
});
