import React, { useState } from 'react';
import { View, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChevronRight, Check, Calendar } from 'lucide-react-native';
import { RootStackParamList } from '../types/navigation';
import { Colors, Radius, Typography } from '../theme/tokens';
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
import { formatVND } from '../data/mockData';

// 49 · Quỹ nghỉ phép
export const LeaveFund49: React.FC<NativeStackScreenProps<RootStackParamList, 'LeaveFund49'>> = ({
  navigation,
}) => {
  const { leaves } = useAppState();
  const usedDays = leaves.reduce((s, l) => s + l.days, 0);
  const remainDays = Math.max(0, 12 - usedDays);

  return (
    <ScreenContainer
      header={<ScreenHeader title="FairWork" onBack={() => navigation.goBack()} badgeText="49/100" />}
      footer={
        <View>
          <View style={{ paddingHorizontal: 20, paddingBottom: 12 }}>
            <AppButton label="Thêm ngày nghỉ" onPress={() => navigation.navigate('CreateLeave50')} />
          </View>
          <BottomTabBarInline
            active="CalendarTab"
            onSelect={(tab) => navigation.navigate('MainTabs', { initialTab: tab })}
          />
        </View>
      }
    >
      <View style={{ gap: 4 }}>
        <AppText variant="overline" color={Colors.primary}>NĂM 2026 · QUỸ TỰ THEO DÕI</AppText>
        <AppText variant="title1">Nghỉ ngơi có kế hoạch</AppText>
      </View>

      <Card tone="brand" style={{ gap: 6 }}>
        <AppText variant="subhead" color="rgba(255,255,255,0.85)">Còn lại theo thiết lập</AppText>
        <AppText variant="display" color="#FFFFFF" style={{ fontSize: 32 }}>
          {remainDays} ngày phép
        </AppText>
        <AppText variant="footnote" color="rgba(255,255,255,0.85)">
          12 ngày trong năm · Đã dùng {usedDays} ngày
        </AppText>
      </Card>

      <Card onPress={() => navigation.navigate('MonthlySummary56')} style={styles.navRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Tổng kết ngày công</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Xem giờ làm đã ghi trong tháng</AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>

      <Card onPress={() => navigation.navigate('Holidays55')} style={styles.navRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Ngày lễ và lịch nghỉ</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Xem lịch để sắp xếp trước</AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>

      <Card onPress={() => navigation.navigate('LeaveHistory53')} style={styles.navRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Lịch sử nghỉ phép</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Theo hợp đồng và thông tin bạn nhập</AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>

      <AppText variant="subhead" color={Colors.ink2}>
        FairWork giúp bạn tự theo dõi. Ngày nghỉ cần được công ty xác nhận theo quy trình riêng.
      </AppText>
    </ScreenContainer>
  );
};

// 50 · Tạo ngày nghỉ
export const CreateLeave50: React.FC<NativeStackScreenProps<RootStackParamList, 'CreateLeave50'>> = ({
  navigation,
}) => {
  const [date, setDate] = useState('27/11/2026');
  const [type, setType] = useState<'Phép năm' | 'Nghỉ ốm' | 'Việc riêng'>('Phép năm');
  const [reason, setReason] = useState('Khám sức khỏe định kỳ cho gia đình');

  return (
    <ScreenContainer
      header={<ScreenHeader title="Tạo ngày nghỉ" onBack={() => navigation.goBack()} badgeText="50/80" />}
      footer={
        <AppButton
          label="Xem lại trước khi lưu"
          onPress={() => navigation.navigate('ReviewLeave51', { date, type, reason })}
        />
      }
    >
      <View style={{ gap: 6 }}>
        <AppText variant="subhead" color={Colors.ink2}>Ngày nghỉ</AppText>
        <TextInput value={date} onChangeText={setDate} style={styles.inputBox} />
      </View>

      <View style={{ gap: 8 }}>
        <AppText variant="subhead" color={Colors.ink2}>Loại nghỉ</AppText>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {(['Phép năm', 'Nghỉ ốm', 'Việc riêng'] as const).map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => setType(t)}
              style={[styles.chip, type === t && { backgroundColor: Colors.primary, borderColor: Colors.primary }]}
            >
              <AppText variant="headline" color={type === t ? '#FFFFFF' : Colors.ink} style={{ fontSize: 13 }}>
                {t}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={{ gap: 6 }}>
        <AppText variant="subhead" color={Colors.ink2}>Ghi chú lý do</AppText>
        <TextInput value={reason} onChangeText={setReason} multiline style={styles.textarea} />
      </View>
    </ScreenContainer>
  );
};

// 51 · Xem lại ngày nghỉ
export const ReviewLeave51: React.FC<NativeStackScreenProps<RootStackParamList, 'ReviewLeave51'>> = ({
  navigation,
  route,
}) => {
  const { date = '27/11/2026', type = 'Phép năm', reason = 'Việc gia đình' } = route.params || {};
  const { addLeave, showToast } = useAppState();

  return (
    <ScreenContainer
      header={<ScreenHeader title="Xem lại ngày nghỉ" onBack={() => navigation.goBack()} badgeText="51/80" />}
      footer={
        <AppButton
          label="Lưu ngày nghỉ"
          onPress={() => {
            addLeave({
              dateRange: date,
              days: 1,
              type: (type as 'Phép năm') || 'Phép năm',
              status: 'Tự ghi nhận',
              note: reason,
            });
            showToast('Đã lưu ngày nghỉ vào quỹ phép năm');
            navigation.replace('LeaveSaved52');
          }}
        />
      }
    >
      <Card style={{ gap: 12 }}>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Ngày nghỉ</AppText>
          <AppText variant="headline">{date}</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Loại phép</AppText>
          <StatusBadge label={type} tone="brand" />
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Số ngày trừ quỹ</AppText>
          <AppText variant="headline">1 ngày</AppText>
        </View>
        <View style={styles.divider} />
        <AppText variant="footnote" color={Colors.ink3}>Lý do: {reason}</AppText>
      </Card>
    </ScreenContainer>
  );
};

// 52 · Đã lưu ngày nghỉ
export const LeaveSaved52: React.FC<NativeStackScreenProps<RootStackParamList, 'LeaveSaved52'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Đã lưu ngày nghỉ" onBack={() => navigation.navigate('LeaveFund49')} badgeText="52/80" />}
      footer={
        <View style={{ gap: 8 }}>
          <AppButton label="Về Quỹ nghỉ phép" onPress={() => navigation.navigate('LeaveFund49')} />
          <AppButton label="Xem lịch sử nghỉ phép" variant="secondary" onPress={() => navigation.navigate('LeaveHistory53')} />
        </View>
      }
    >
      <Card tone="soft" style={{ alignItems: 'center', paddingVertical: 32, gap: 10 }}>
        <View style={styles.circleCheck}>
          <Check size={28} color="#FFFFFF" strokeWidth={2.5} />
        </View>
        <AppText variant="title2" color={Colors.primary}>Đã ghi nhận ngày nghỉ</AppText>
        <AppText variant="subhead" color={Colors.ink2} align="center">
          Số ngày phép còn lại trong năm của bạn đã được cập nhật tự động.
        </AppText>
      </Card>
    </ScreenContainer>
  );
};

// 53 · Lịch sử nghỉ phép
export const LeaveHistory53: React.FC<NativeStackScreenProps<RootStackParamList, 'LeaveHistory53'>> = ({
  navigation,
}) => {
  const { leaves } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Lịch sử nghỉ phép" onBack={() => navigation.goBack()} badgeText="53/80" />}
    >
      {leaves.map((l) => (
        <Card
          key={l.id}
          onPress={() => navigation.navigate('LeaveDetail54', { leaveId: l.id })}
          style={{ gap: 6 }}
        >
          <View style={styles.kvRow}>
            <AppText variant="headline">{l.dateRange}</AppText>
            <StatusBadge label={l.status} tone="success" />
          </View>
          <AppText variant="subhead" color={Colors.ink2}>
            {l.type} · {l.days} ngày · {l.note}
          </AppText>
        </Card>
      ))}
    </ScreenContainer>
  );
};

// 54 · Chi tiết ngày nghỉ
export const LeaveDetail54: React.FC<NativeStackScreenProps<RootStackParamList, 'LeaveDetail54'>> = ({
  navigation,
  route,
}) => {
  const { leaves } = useAppState();
  const item = leaves.find((x) => x.id === route.params?.leaveId) || leaves[0];
  return (
    <ScreenContainer
      header={<ScreenHeader title="Chi tiết ngày nghỉ" onBack={() => navigation.goBack()} badgeText="54/80" />}
    >
      <Card style={{ gap: 12 }}>
        <StatusBadge label={item.status} tone="success" />
        <AppText variant="title2">{item.dateRange}</AppText>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Loại nghỉ</AppText>
          <AppText variant="headline">{item.type}</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Số ngày</AppText>
          <AppText variant="headline">{item.days} ngày</AppText>
        </View>
        <View style={styles.divider} />
        <AppText variant="subhead" color={Colors.ink2}>{item.note}</AppText>
      </Card>
    </ScreenContainer>
  );
};

// 55 · Ngày lễ và lịch nghỉ
export const Holidays55: React.FC<NativeStackScreenProps<RootStackParamList, 'Holidays55'>> = ({
  navigation,
}) => {
  const holidays = [
    ['Tết Dương lịch 2027', '01/01/2027', '1 ngày có hưởng lương'],
    ['Tết Nguyên Đán Đinh Mùi', '06/02 – 14/02/2027', '5 ngày luật định + nghỉ tuần'],
    ['Giỗ Tổ Hùng Vương', '16/04/2027', '1 ngày có hưởng lương'],
    ['30/04 & Quốc tế Lao động 01/05', '30/04 – 01/05/2027', '2 ngày có hưởng lương'],
  ];

  return (
    <ScreenContainer
      header={<ScreenHeader title="Ngày lễ và lịch nghỉ" onBack={() => navigation.goBack()} badgeText="55/80" />}
    >
      <InfoBanner text="Nếu đi làm vào ngày lễ, Tết, bạn được hưởng ít nhất 300% chưa kể lương ngày lễ." />
      {holidays.map(([name, date, desc]) => (
        <Card key={name} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
          <View style={styles.iconBox}>
            <Calendar size={20} color={Colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="headline" style={{ fontSize: 15 }}>{name}</AppText>
            <AppText variant="footnote" color={Colors.primary}>{date}</AppText>
            <AppText variant="footnote" color={Colors.ink3}>{desc}</AppText>
          </View>
        </Card>
      ))}
    </ScreenContainer>
  );
};

// 56 · Tổng kết tháng
export const MonthlySummary56: React.FC<NativeStackScreenProps<RootStackParamList, 'MonthlySummary56'>> = ({
  navigation,
}) => {
  const { novemberStats } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Tổng kết tháng 11" onBack={() => navigation.goBack()} badgeText="56/80" />}
      footer={<AppButton label="Xem báo cáo thu nhập" onPress={() => navigation.navigate('IncomeReport57')} />}
    >
      <Card tone="brand" style={{ gap: 6 }}>
        <AppText variant="subhead" color="rgba(255,255,255,0.8)">Tổng hợp đến 21/11/2026</AppText>
        <AppText variant="display" color="#FFFFFF">{formatVND(novemberStats.estimatedSalary)}</AppText>
      </Card>
      <Card style={{ gap: 12 }}>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Ngày công đã ghi</AppText>
          <AppText variant="headline">{novemberStats.workDaysCount} ngày</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Tổng giờ tăng ca</AppText>
          <AppText variant="headline">{novemberStats.totalOtHours} giờ</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Ngày nghỉ phép</AppText>
          <AppText variant="headline">{novemberStats.leaveDaysCount} ngày</AppText>
        </View>
      </Card>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  navRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  inputBox: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    height: 50,
    fontFamily: Typography.body.fontFamily,
    fontSize: 16,
    color: Colors.ink,
  },
  textarea: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    padding: 14,
    minHeight: 90,
    textAlignVertical: 'top',
    fontFamily: Typography.subhead.fontFamily,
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
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
