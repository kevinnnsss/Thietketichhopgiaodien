import React, { useState } from 'react';
import { View, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  User,
  Briefcase,
  Calendar,
  Check,
  Bell,
  Clock,
  Receipt,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react-native';
import { RootStackParamList } from '../types/navigation';
import { Colors, Radius, Typography } from '../theme/tokens';
import {
  AppButton,
  AppText,
  BrandSwitch,
  Card,
  InfoBanner,
  ListRow,
  ScreenContainer,
  ScreenHeader,
  StatusBadge,
} from '../components/Primitives';
import { useAppState } from '../context/AppStateContext';
import { formatVND } from '../data/mockData';

// 81 · Hồ sơ cá nhân
export const Profile81: React.FC<NativeStackScreenProps<RootStackParamList, 'Profile81'>> = ({
  navigation,
}) => {
  const { profile } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Hồ sơ cá nhân" onBack={() => navigation.goBack()} badgeText="81/100" />}
      footer={<AppButton label="Sửa hồ sơ cá nhân" onPress={() => navigation.navigate('EditProfile82')} />}
    >
      <Card tone="brand" style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <View style={styles.avatarLg}>
          <AppText variant="title2" color={Colors.primary}>{profile.initials}</AppText>
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="title2" color="#FFFFFF">{profile.fullName}</AppText>
          <AppText variant="subhead" color="rgba(255,255,255,0.85)">
            Mã NV: {profile.employeeCode} · {profile.team}
          </AppText>
        </View>
      </Card>

      <Card style={{ gap: 12 }}>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Công ty</AppText>
          <AppText variant="headline" style={{ fontSize: 15 }}>{profile.company}</AppText>
        </View>
        <View style={styles.divider} />
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Số điện thoại</AppText>
          <AppText variant="headline" style={{ fontSize: 15 }}>{profile.phone}</AppText>
        </View>
        <View style={styles.divider} />
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Lương cơ bản</AppText>
          <AppText variant="headline" style={{ fontSize: 15 }}>{formatVND(profile.baseSalary)}</AppText>
        </View>
      </Card>

      <Card onPress={() => navigation.navigate('JobInfo83')} style={styles.navRow}>
        <Briefcase size={20} color={Colors.primary} />
        <View style={{ flex: 1 }}>
          <AppText variant="headline" style={{ fontSize: 15 }}>Thông tin công việc & kỳ lương</AppText>
          <AppText variant="footnote" color={Colors.ink3}>Chỉnh đơn vị, ngày chốt công & nhận lương</AppText>
        </View>
        <ChevronRight size={18} color={Colors.ink3} />
      </Card>
    </ScreenContainer>
  );
};

// 82 · Sửa hồ sơ cá nhân
export const EditProfile82: React.FC<NativeStackScreenProps<RootStackParamList, 'EditProfile82'>> = ({
  navigation,
}) => {
  const { profile, updateProfile, showToast } = useAppState();
  const [fullName, setFullName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone);
  const [code, setCode] = useState(profile.employeeCode);

  return (
    <ScreenContainer
      header={<ScreenHeader title="Sửa hồ sơ" onBack={() => navigation.goBack()} badgeText="82/100" />}
      footer={
        <AppButton
          label="Lưu thông tin"
          onPress={() => {
            const parts = fullName.trim().split(/\s+/);
            const initials =
              parts.length >= 2
                ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
                : fullName.slice(0, 2).toUpperCase();
            updateProfile({ fullName, phone, employeeCode: code, initials });
            showToast('Đã cập nhật hồ sơ cá nhân');
            navigation.goBack();
          }}
        />
      }
    >
      <View style={{ gap: 6 }}>
        <AppText variant="subhead" color={Colors.ink2}>Họ và tên</AppText>
        <TextInput value={fullName} onChangeText={setFullName} style={styles.inputBox} />
      </View>
      <View style={{ gap: 6 }}>
        <AppText variant="subhead" color={Colors.ink2}>Mã nhân viên</AppText>
        <TextInput value={code} onChangeText={setCode} style={styles.inputBox} />
      </View>
      <View style={{ gap: 6 }}>
        <AppText variant="subhead" color={Colors.ink2}>Số điện thoại</AppText>
        <TextInput value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={styles.inputBox} />
      </View>
    </ScreenContainer>
  );
};

// 83 · Thông tin công việc
export const JobInfo83: React.FC<NativeStackScreenProps<RootStackParamList, 'JobInfo83'>> = ({
  navigation,
}) => {
  const { profile, updateProfile } = useAppState();
  const [company, setCompany] = useState(profile.company);
  const [team, setTeam] = useState(profile.team);

  return (
    <ScreenContainer
      header={<ScreenHeader title="Thông tin công việc" onBack={() => navigation.goBack()} badgeText="83/100" />}
      footer={
        <AppButton
          label="Tiếp tục cấu hình kỳ lương"
          onPress={() => {
            updateProfile({ company, team });
            navigation.navigate('PayCycle84');
          }}
        />
      }
    >
      <View style={{ gap: 6 }}>
        <AppText variant="subhead" color={Colors.ink2}>Doanh nghiệp / Nhà máy</AppText>
        <TextInput value={company} onChangeText={setCompany} style={styles.inputBox} />
      </View>
      <View style={{ gap: 6 }}>
        <AppText variant="subhead" color={Colors.ink2}>Tổ / Bộ phận</AppText>
        <TextInput value={team} onChangeText={setTeam} style={styles.inputBox} />
      </View>
      <Card onPress={() => navigation.navigate('SetupSalary06')} style={styles.navRow}>
        <Receipt size={20} color={Colors.primary} />
        <View style={{ flex: 1 }}>
          <AppText variant="headline" style={{ fontSize: 15 }}>Lương cơ bản hợp đồng</AppText>
          <AppText variant="footnote" color={Colors.ink3}>{formatVND(profile.baseSalary)} / {profile.standardDays} ngày</AppText>
        </View>
        <ChevronRight size={18} color={Colors.ink3} />
      </Card>
    </ScreenContainer>
  );
};

// 84 · Chu kỳ & ngày nhận lương
export const PayCycle84: React.FC<NativeStackScreenProps<RootStackParamList, 'PayCycle84'>> = ({
  navigation,
}) => {
  const { profile, updateProfile } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Chu kỳ & kỳ lương" onBack={() => navigation.goBack()} badgeText="84/100" />}
      footer={
        <AppButton
          label="Lưu thiết lập lương"
          onPress={() => navigation.replace('SalaryConfigSaved85')}
        />
      }
    >
      <AppText variant="title2">Thiết lập ngày chốt công & phát lương</AppText>
      <Card style={{ gap: 12 }}>
        <AppText variant="headline">Ngày chốt công hằng tháng</AppText>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {[25, 28, 30].map((d) => (
            <TouchableOpacity
              key={d}
              onPress={() => updateProfile({ cutoffDay: d })}
              style={[styles.chip, profile.cutoffDay === d && styles.chipActive]}
            >
              <AppText variant="headline" color={profile.cutoffDay === d ? '#FFFFFF' : Colors.ink} style={{ fontSize: 14 }}>
                Ngày {d}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>
      </Card>

      <Card style={{ gap: 12 }}>
        <AppText variant="headline">Ngày nhận lương dự kiến</AppText>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {[5, 10, 15].map((d) => (
            <TouchableOpacity
              key={d}
              onPress={() => updateProfile({ paydayDay: d })}
              style={[styles.chip, profile.paydayDay === d && styles.chipActive]}
            >
              <AppText variant="headline" color={profile.paydayDay === d ? '#FFFFFF' : Colors.ink} style={{ fontSize: 14 }}>
                Ngày {d} tháng sau
              </AppText>
            </TouchableOpacity>
          ))}
        </View>
      </Card>
      <InfoBanner text="FairWork tự động đếm ngược đến ngày phát lương và nhắc bạn chụp phiếu lương ngay khi có tiền về." />
    </ScreenContainer>
  );
};

// 85 · Lưu thiết lập lương
export const SalaryConfigSaved85: React.FC<NativeStackScreenProps<RootStackParamList, 'SalaryConfigSaved85'>> = ({
  navigation,
}) => {
  const { profile, hourlyRate } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Đã lưu thiết lập" onBack={() => navigation.goBack()} badgeText="85/100" />}
      footer={<AppButton label="Quay lại Tài khoản" onPress={() => navigation.navigate('AccountSettings16')} />}
    >
      <Card tone="soft" style={{ alignItems: 'center', paddingVertical: 28, gap: 10 }}>
        <View style={styles.circleCheck}>
          <Check size={28} color="#FFFFFF" strokeWidth={2.5} />
        </View>
        <AppText variant="title2" color={Colors.primary}>Đã cập nhật chu kỳ lương</AppText>
        <AppText variant="subhead" color={Colors.ink2} align="center">
          Chốt công ngày {profile.cutoffDay} · Nhận lương ngày {profile.paydayDay} hằng tháng · Đơn giá giờ {formatVND(hourlyRate)}/h.
        </AppText>
      </Card>
    </ScreenContainer>
  );
};

// 86 · Cài đặt nhắc nhở
export const ReminderSettings86: React.FC<NativeStackScreenProps<RootStackParamList, 'ReminderSettings86'>> = ({
  navigation,
}) => {
  const { profile } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Cài đặt nhắc nhở" onBack={() => navigation.goBack()} badgeText="86/100" />}
    >
      <InfoBanner text="Tuỳ chỉnh từng nhắc nhở theo ca làm thực tế để không bao giờ quên bấm giờ hoặc kiểm tra sổ bảo hiểm." />
      <Card style={{ paddingVertical: 6 }}>
        <ListRow
          icon={<Clock size={18} color={Colors.primary} />}
          iconBg={Colors.primarySoft}
          title="Nhắc vào ca"
          subtitle={`Lúc ${profile.remindClockInTime} các ngày đi làm`}
          rightText={profile.remindClockInEnabled ? 'Bật' : 'Tắt'}
          onPress={() => navigation.navigate('ClockInReminder87')}
        />
        <View style={styles.divider} />
        <ListRow
          icon={<Bell size={18} color={Colors.warn} />}
          iconBg={Colors.warnSoft}
          title="Nhắc tan ca & tăng ca"
          subtitle={`Lúc ${profile.remindLogTime} sau ca`}
          rightText={profile.remindLogEnabled ? 'Bật' : 'Tắt'}
          onPress={() => navigation.navigate('ClockOutReminder88')}
        />
        <View style={styles.divider} />
        <ListRow
          icon={<Receipt size={18} color={Colors.primary} />}
          iconBg={Colors.primarySoft}
          title="Nhắc ngày nhận lương"
          subtitle={`Ngày ${profile.paydayDay} hằng tháng`}
          rightText={profile.remindPayslipEnabled ? 'Bật' : 'Tắt'}
          onPress={() => navigation.navigate('PaydayReminder89')}
        />
        <View style={styles.divider} />
        <ListRow
          icon={<ShieldCheck size={18} color={Colors.success} />}
          iconBg={Colors.successSoft}
          title="Nhắc kiểm tra BHXH"
          subtitle={`Ngày ${profile.remindBhxhDay} hằng tháng`}
          rightText={profile.remindBhxhEnabled ? 'Bật' : 'Tắt'}
          onPress={() => navigation.navigate('BhxhCheckReminder90')}
        />
      </Card>
    </ScreenContainer>
  );
};

// 87 · Nhắc vào ca
export const ClockInReminder87: React.FC<NativeStackScreenProps<RootStackParamList, 'ClockInReminder87'>> = ({
  navigation,
}) => {
  const { profile, updateProfile, showToast } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Nhắc vào ca" onBack={() => navigation.goBack()} badgeText="87/100" />}
    >
      <Card style={styles.kvRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Nhắc bấm nút Vào ca</AppText>
          <AppText variant="footnote" color={Colors.ink3}>Trước giờ vào ca 15 phút</AppText>
        </View>
        <BrandSwitch
          value={profile.remindClockInEnabled}
          onValueChange={(v) => {
            updateProfile({ remindClockInEnabled: v });
            showToast(v ? 'Đã bật nhắc vào ca' : 'Đã tắt nhắc vào ca');
          }}
        />
      </Card>
      <Card style={{ gap: 10 }}>
        <AppText variant="headline">Khung giờ nhắc</AppText>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {['07:10', '07:15', '07:25'].map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => updateProfile({ remindClockInTime: t })}
              style={[styles.chip, profile.remindClockInTime === t && styles.chipActive]}
            >
              <AppText variant="headline" color={profile.remindClockInTime === t ? '#FFFFFF' : Colors.ink} style={{ fontSize: 14 }}>
                {t}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 88 · Nhắc tan ca & tăng ca
export const ClockOutReminder88: React.FC<NativeStackScreenProps<RootStackParamList, 'ClockOutReminder88'>> = ({
  navigation,
}) => {
  const { profile, updateProfile, showToast } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Nhắc tan ca" onBack={() => navigation.goBack()} badgeText="88/100" />}
      footer={<AppButton label="Xem thử thông báo 17:02" variant="soft" onPress={() => navigation.navigate('LockReminder09')} />}
    >
      <Card style={styles.kvRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Nhắc khi hết giờ làm chính</AppText>
          <AppText variant="footnote" color={Colors.ink3}>Hỏi nhanh xem hôm nay có tăng ca không</AppText>
        </View>
        <BrandSwitch
          value={profile.remindLogEnabled}
          onValueChange={(v) => {
            updateProfile({ remindLogEnabled: v });
            showToast(v ? 'Đã bật nhắc tan ca' : 'Đã tắt nhắc tan ca');
          }}
        />
      </Card>
      <Card style={{ gap: 10 }}>
        <AppText variant="headline">Giờ gửi thông báo</AppText>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {['16:35', '17:02', '20:00'].map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => updateProfile({ remindLogTime: t })}
              style={[styles.chip, profile.remindLogTime === t && styles.chipActive]}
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

// 89 · Nhắc ngày nhận lương
export const PaydayReminder89: React.FC<NativeStackScreenProps<RootStackParamList, 'PaydayReminder89'>> = ({
  navigation,
}) => {
  const { profile, updateProfile, showToast } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Nhắc nhận lương" onBack={() => navigation.goBack()} badgeText="89/100" />}
    >
      <Card style={styles.kvRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Nhắc chụp phiếu lương</AppText>
          <AppText variant="footnote" color={Colors.ink3}>Vào ngày {profile.paydayDay} hằng tháng lúc 19:30</AppText>
        </View>
        <BrandSwitch
          value={profile.remindPayslipEnabled}
          onValueChange={(v) => {
            updateProfile({ remindPayslipEnabled: v });
            showToast(v ? 'Đã bật nhắc chụp phiếu lương' : 'Đã tắt nhắc phiếu lương');
          }}
        />
      </Card>
    </ScreenContainer>
  );
};

// 90 · Nhắc đối chiếu BHXH
export const BhxhCheckReminder90: React.FC<NativeStackScreenProps<RootStackParamList, 'BhxhCheckReminder90'>> = ({
  navigation,
}) => {
  const { profile, updateProfile, showToast } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Nhắc kiểm tra BHXH" onBack={() => navigation.goBack()} badgeText="90/100" />}
    >
      <Card style={styles.kvRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Nhắc kiểm tra VssID</AppText>
          <AppText variant="footnote" color={Colors.ink3}>Vào ngày {profile.remindBhxhDay} hằng tháng</AppText>
        </View>
        <BrandSwitch
          value={profile.remindBhxhEnabled}
          onValueChange={(v) => {
            updateProfile({ remindBhxhEnabled: v });
            showToast(v ? 'Đã bật nhắc kiểm tra BHXH' : 'Đã tắt nhắc kiểm tra BHXH');
          }}
        />
      </Card>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  avatarLg: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kvRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  divider: { height: 1, backgroundColor: Colors.line },
  navRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  inputBox: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    height: 52,
    fontFamily: Typography.body.fontFamily,
    fontSize: 16,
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
  circleCheck: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
