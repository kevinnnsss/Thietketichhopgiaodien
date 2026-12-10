import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChevronRight, Clock, Calendar, Bell, Check } from 'lucide-react-native';
import { RootStackParamList } from '../types/navigation';
import { Colors, Radius, Typography } from '../theme/tokens';
import {
  AppButton,
  AppText,
  BottomTabBarInline,
  BrandSwitch,
  Card,
  InfoBanner,
  ScreenContainer,
  ScreenHeader,
  StatusBadge,
} from '../components/Primitives';
import { useAppState } from '../context/AppStateContext';

// 41 · Trung tâm tiện ích
export const UtilitiesHub41: React.FC<NativeStackScreenProps<RootStackParamList, 'UtilitiesHub41'>> = ({
  navigation,
}) => {
  const tiles: Array<{ title: string; route: keyof RootStackParamList }> = [
    { title: 'Lịch ca & tăng ca', route: 'WeeklyShift42' },
    { title: 'Nghỉ phép', route: 'LeaveFund49' },
    { title: 'Thu nhập & báo cáo', route: 'IncomeReport57' },
    { title: 'Hồ sơ BHXH', route: 'BhxhProfile65' },
    { title: 'Hồ sơ đề nghị', route: 'RequestDossier73' },
    { title: 'Trợ giúp FairWork', route: 'SupportCenter77' },
    { title: 'Hồ sơ & kỳ lương', route: 'Profile81' },
    { title: 'Nhắc nhở thông minh', route: 'ReminderSettings86' },
    { title: 'Tra cứu cá nhân', route: 'PersonalSearch91' },
    { title: 'Sao lưu & khôi phục', route: 'BackupData96' },
  ];

  return (
    <ScreenContainer
      header={<ScreenHeader title="FairWork" onBack={() => navigation.goBack()} badgeText="41/100" />}
      footer={
        <View>
          <View style={{ paddingHorizontal: 20, paddingBottom: 12 }}>
            <AppButton
              label="Quản lý dữ liệu cá nhân"
              onPress={() => navigation.navigate('DataManagement79')}
            />
          </View>
          <BottomTabBarInline
            active="CalendarTab"
            onSelect={(tab) => navigation.navigate('MainTabs', { screen: tab })}
          />
        </View>
      }
    >
      <View style={{ gap: 4 }}>
        <AppText variant="overline" color={Colors.primary}>TIỆN ÍCH CỦA BẠN</AppText>
        <AppText variant="title1">Tiện ích của bạn</AppText>
      </View>

      <Card tone="brand" style={{ gap: 6 }}>
        <AppText variant="subhead" color="rgba(255,255,255,0.85)">
          FairWork đồng hành
        </AppText>
        <AppText variant="title2" color="#FFFFFF">
          Rõ công · Đủ lương
        </AppText>
        <AppText variant="footnote" color="rgba(255,255,255,0.85)">
          Mở nhanh công cụ bạn cần mỗi ngày.
        </AppText>
      </Card>

      <View style={styles.gridWrap}>
        {tiles.map((t) => (
          <Card
            key={t.title}
            onPress={() => navigation.navigate(t.route as never)}
            style={styles.gridCard}
          >
            <AppText variant="headline" numberOfLines={2} style={{ fontSize: 15, flex: 1, paddingRight: 6 }}>
              {t.title}
            </AppText>
            <ChevronRight size={18} color={Colors.primary} />
          </Card>
        ))}
      </View>

      <AppButton
        label="Xem danh mục đủ 100 màn hình"
        variant="soft"
        onPress={() => navigation.navigate('ScreenDirectory')}
      />
    </ScreenContainer>
  );
};

// 42 · Lịch ca tuần
export const WeeklyShift42: React.FC<NativeStackScreenProps<RootStackParamList, 'WeeklyShift42'>> = ({
  navigation,
}) => {
  const { weeklyShifts } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Lịch ca tuần" onBack={() => navigation.goBack()} badgeText="42/80" />}
      footer={
        <View style={{ gap: 8 }}>
          <AppButton label="Tổng quan tăng ca" onPress={() => navigation.navigate('OtOverview46')} />
          <AppButton label="Đổi lịch ca" variant="secondary" onPress={() => navigation.navigate('SwapShift44')} />
        </View>
      }
    >
      <AppText variant="subhead" color={Colors.ink2}>Tuần 23/11 – 29/11/2026 · Tổ may 3</AppText>
      <Card style={{ gap: 10 }}>
        {weeklyShifts.map((item, idx) => (
          <View key={item.date}>
            <TouchableOpacity
              onPress={() => navigation.navigate('ShiftDetail43', { dayLabel: `${item.day}, ${item.date}` })}
              style={styles.rowItem}
            >
              <View style={{ flex: 1 }}>
                <AppText variant="headline" style={{ fontSize: 15 }}>
                  {item.day} · {item.date}
                </AppText>
                <AppText variant="footnote" color={Colors.ink3}>{item.note}</AppText>
              </View>
              <StatusBadge
                label={item.shift}
                tone={item.shift === 'Nghỉ tuần' ? 'neutral' : item.shift === 'Ca đêm' ? 'warn' : 'brand'}
              />
              <ChevronRight size={16} color={Colors.ink3} />
            </TouchableOpacity>
            {idx < weeklyShifts.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </Card>
    </ScreenContainer>
  );
};

// 43 · Chi tiết ca làm
export const ShiftDetail43: React.FC<NativeStackScreenProps<RootStackParamList, 'ShiftDetail43'>> = ({
  navigation,
  route,
}) => {
  const dayLabel = route.params?.dayLabel || 'Thứ Hai, 23/11';
  const { profile } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title={dayLabel} onBack={() => navigation.goBack()} badgeText="43/80" />}
      footer={<AppButton label="Đổi ca ngày này" onPress={() => navigation.navigate('SwapShift44')} />}
    >
      <Card tone="brand" style={{ gap: 6 }}>
        <AppText variant="subhead" color="rgba(255,255,255,0.8)">Ca phân công</AppText>
        <AppText variant="title2" color="#FFFFFF">{profile.shiftType} · {profile.shiftStart} – {profile.shiftEnd}</AppText>
        <AppText variant="footnote" color="rgba(255,255,255,0.85)">{profile.team} · {profile.company}</AppText>
      </Card>
      <Card style={{ gap: 10 }}>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Giờ vào ca</AppText>
          <AppText variant="headline">{profile.shiftStart}</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Nghỉ giữa ca</AppText>
          <AppText variant="headline">11:30 – 12:30 (60 phút)</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Giờ tan ca chuẩn</AppText>
          <AppText variant="headline">{profile.shiftEnd}</AppText>
        </View>
      </Card>
      <InfoBanner text="Nếu ở lại làm thêm sau 16:30, hệ thống tự động nhân hệ số tối thiểu 150%." />
    </ScreenContainer>
  );
};

// 44 · Đổi lịch ca
export const SwapShift44: React.FC<NativeStackScreenProps<RootStackParamList, 'SwapShift44'>> = ({
  navigation,
}) => {
  const [targetDay, setTargetDay] = useState('25/11');
  const [targetShift, setTargetShift] = useState<'Ca ngày' | 'Ca đêm'>('Ca đêm');

  return (
    <ScreenContainer
      header={<ScreenHeader title="Đổi lịch ca" onBack={() => navigation.goBack()} badgeText="44/80" />}
      footer={
        <AppButton
          label="Tiếp tục xác nhận"
          onPress={() => navigation.navigate('ConfirmSwap45', { targetDay, targetShift })}
        />
      }
    >
      <AppText variant="title2">Chọn ngày & ca muốn đổi</AppText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {['24/11', '25/11', '26/11', '27/11', '28/11'].map((d) => (
          <TouchableOpacity
            key={d}
            onPress={() => setTargetDay(d)}
            style={[styles.chip, targetDay === d && { backgroundColor: Colors.primary, borderColor: Colors.primary }]}
          >
            <AppText variant="headline" color={targetDay === d ? '#FFFFFF' : Colors.ink} style={{ fontSize: 14 }}>
              Ngày {d}
            </AppText>
          </TouchableOpacity>
        ))}
      </View>

      <AppText variant="subhead" color={Colors.ink2}>Chuyển sang</AppText>
      {(['Ca ngày', 'Ca đêm'] as const).map((s) => (
        <Card
          key={s}
          onPress={() => setTargetShift(s)}
          style={targetShift === s ? { borderWidth: 1.5, borderColor: Colors.primary, backgroundColor: Colors.primarySoft } : undefined}
        >
          <AppText variant="headline">{s}</AppText>
          <AppText variant="footnote" color={Colors.ink2}>
            {s === 'Ca ngày' ? '07:30 – 16:30 · Hệ số ngày' : '22:00 – 06:00 · Phụ cấp đêm +30%'}
          </AppText>
        </Card>
      ))}
    </ScreenContainer>
  );
};

// 45 · Xác nhận đổi ca
export const ConfirmSwap45: React.FC<NativeStackScreenProps<RootStackParamList, 'ConfirmSwap45'>> = ({
  navigation,
  route,
}) => {
  const { targetDay = '25/11', targetShift = 'Ca đêm' } = route.params || {};
  const { swapWeeklyShift, showToast } = useAppState();

  return (
    <ScreenContainer
      header={<ScreenHeader title="Xác nhận đổi ca" onBack={() => navigation.goBack()} badgeText="45/80" />}
      footer={
        <AppButton
          label="Lưu thay đổi lịch ca"
          onPress={() => {
            swapWeeklyShift(targetDay, targetShift, targetShift === 'Ca đêm' ? '22:00 – 06:00' : '07:30 – 16:30');
            showToast(`Đã cập nhật lịch ca ngày ${targetDay}`);
            navigation.navigate('WeeklyShift42');
          }}
        />
      }
    >
      <Card tone="soft" style={{ gap: 10 }}>
        <AppText variant="overline" color={Colors.primary}>XEM LẠI THAY ĐỔI</AppText>
        <AppText variant="title2">Ngày {targetDay}/2026</AppText>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Ca mới</AppText>
          <AppText variant="headline" color={Colors.primary}>{targetShift}</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Khung giờ</AppText>
          <AppText variant="headline">{targetShift === 'Ca đêm' ? '22:00 – 06:00' : '07:30 – 16:30'}</AppText>
        </View>
      </Card>
      <InfoBanner text="Lịch ca trên máy giúp nhắc đúng giờ tan ca và áp đúng phụ cấp ban đêm +30%." />
    </ScreenContainer>
  );
};

// 46 · Tổng quan tăng ca
export const OtOverview46: React.FC<NativeStackScreenProps<RootStackParamList, 'OtOverview46'>> = ({
  navigation,
}) => {
  const { novemberStats } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Tổng quan tăng ca" onBack={() => navigation.goBack()} badgeText="46/80" />}
      footer={
        <View style={{ gap: 8 }}>
          <AppButton label="Lập kế hoạch tăng ca" onPress={() => navigation.navigate('OtPlan47')} />
          <AppButton label="Cài đặt nhắc ghi giờ" variant="secondary" onPress={() => navigation.navigate('LogReminderSetting48')} />
        </View>
      }
    >
      <Card tone="brand" style={{ gap: 6 }}>
        <AppText variant="subhead" color="rgba(255,255,255,0.8)">Tháng 11/2026</AppText>
        <AppText variant="display" color="#FFFFFF">{novemberStats.totalOtHours} giờ</AppText>
        <AppText variant="footnote" color="rgba(255,255,255,0.85)">
          Giới hạn an toàn theo luật: tối đa 40 giờ/tháng
        </AppText>
      </Card>

      <Card style={{ gap: 12 }}>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Tăng ca ngày thường (150%)</AppText>
          <AppText variant="headline">{novemberStats.totalOtHours} giờ</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Tăng ca Chủ nhật (200%)</AppText>
          <AppText variant="headline">0 giờ</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Tăng ca ngày lễ (300%)</AppText>
          <AppText variant="headline">0 giờ</AppText>
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 47 · Kế hoạch tăng ca
export const OtPlan47: React.FC<NativeStackScreenProps<RootStackParamList, 'OtPlan47'>> = ({
  navigation,
}) => {
  const { showToast, hourlyRate } = useAppState();
  const [targetHours, setTargetHours] = useState(24);
  const est = Math.round(targetHours * hourlyRate * 1.5);

  return (
    <ScreenContainer
      header={<ScreenHeader title="Kế hoạch tăng ca" onBack={() => navigation.goBack()} badgeText="47/80" />}
      footer={
        <AppButton
          label="Lưu mục tiêu tháng"
          onPress={() => {
            showToast(`Đã đặt mục tiêu ${targetHours} giờ tăng ca trong tháng`);
            navigation.goBack();
          }}
        />
      }
    >
      <Card style={{ gap: 12 }}>
        <AppText variant="headline">Mục tiêu giờ tăng ca tháng 11</AppText>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {[16, 24, 32, 40].map((h) => (
            <TouchableOpacity
              key={h}
              onPress={() => setTargetHours(h)}
              style={[styles.chip, targetHours === h && { backgroundColor: Colors.primary, borderColor: Colors.primary }]}
            >
              <AppText variant="headline" color={targetHours === h ? '#FFFFFF' : Colors.ink} style={{ fontSize: 14 }}>
                {h}h
              </AppText>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.divider} />
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Thu nhập tăng ca dự kiến</AppText>
          <AppText variant="title3" color={Colors.primary}>
            +{est.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}đ
          </AppText>
        </View>
      </Card>
      <InfoBanner text="Theo Điều 107 Bộ luật Lao động, giờ làm thêm không quá 40 giờ/tháng để đảm bảo sức khỏe." />
    </ScreenContainer>
  );
};

// 48 · Nhắc ghi giờ
export const LogReminderSetting48: React.FC<NativeStackScreenProps<RootStackParamList, 'LogReminderSetting48'>> = ({
  navigation,
}) => {
  const { profile, updateProfile, showToast } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Nhắc ghi giờ" onBack={() => navigation.goBack()} badgeText="48/80" />}
      footer={
        <AppButton
          label="Xem thử thông báo màn hình khoá"
          variant="soft"
          onPress={() => navigation.navigate('LockReminder09')}
        />
      }
    >
      <Card style={{ gap: 14 }}>
        <View style={styles.kvRow}>
          <View style={{ flex: 1 }}>
            <AppText variant="headline">Nhắc sau giờ tan ca</AppText>
            <AppText variant="footnote" color={Colors.ink3}>Gửi lúc {profile.remindLogTime} các ngày đi làm</AppText>
          </View>
          <BrandSwitch
            value={profile.remindLogEnabled}
            onValueChange={(v) => {
              updateProfile({ remindLogEnabled: v });
              showToast(v ? 'Đã bật nhắc ghi giờ tan ca' : 'Đã tắt nhắc ghi giờ');
            }}
          />
        </View>
        <View style={styles.divider} />
        <AppText variant="subhead" color={Colors.ink2}>Chọn khung giờ nhắc</AppText>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {['16:45', '17:00', '20:00'].map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => updateProfile({ remindLogTime: t })}
              style={[styles.chip, profile.remindLogTime === t && { backgroundColor: Colors.primary, borderColor: Colors.primary }]}
            >
              <AppText variant="headline" color={profile.remindLogTime === t ? '#FFFFFF' : Colors.ink} style={{ fontSize: 14 }}>
                {t}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>
      </Card>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  gridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  gridCard: {
    width: '48.2%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 74,
    padding: 14,
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
  },
  divider: { height: 1, backgroundColor: Colors.line },
  kvRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.line,
    backgroundColor: Colors.surface,
  },
});
