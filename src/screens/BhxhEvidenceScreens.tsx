import React, { useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChevronRight, Check, Camera, ShieldCheck } from 'lucide-react-native';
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

// 65 · Hồ sơ BHXH
export const BhxhProfile65: React.FC<NativeStackScreenProps<RootStackParamList, 'BhxhProfile65'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="FairWork" onBack={() => navigation.goBack()} badgeText="65/100" />}
      footer={
        <View>
          <View style={{ paddingHorizontal: 20, paddingBottom: 12 }}>
            <AppButton
              label="Kiểm tra tháng chưa ghi nhận"
              onPress={() => navigation.navigate('BhxhMonthDetail29', { month: 6, year: 2026 })}
            />
          </View>
          <BottomTabBarInline
            active="BhxhTab"
            onSelect={(tab) => navigation.navigate('MainTabs', { initialTab: tab })}
          />
        </View>
      }
    >
      <View style={{ gap: 4 }}>
        <AppText variant="overline" color={Colors.primary}>CẬP NHẬT GẦN NHẤT · 20/11/2026</AppText>
        <AppText variant="title1">Hồ sơ BHXH</AppText>
      </View>

      <Card tone="brand" style={{ gap: 6 }}>
        <AppText variant="subhead" color="rgba(255,255,255,0.85)">Quá trình được ghi nhận</AppText>
        <AppText variant="display" color="#FFFFFF" style={{ fontSize: 32 }}>
          40 / 44 tháng
        </AppText>
        <AppText variant="footnote" color="rgba(255,255,255,0.85)">
          3 tháng chưa nộp · 1 tháng đang chờ
        </AppText>
      </Card>

      <Card onPress={() => navigation.navigate('BhxhHistory69')} style={styles.navRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Lịch sử đóng BHXH</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Xem quá trình theo từng năm</AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>

      <Card onPress={() => navigation.navigate('InputBhxh66')} style={styles.navRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Nhập thông tin từ VssID</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Không hỏi mật khẩu tài khoản</AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>

      <Card onPress={() => navigation.navigate('MyEvidence70')} style={styles.navRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Bằng chứng đối chiếu</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Phiếu lương và tài liệu liên quan</AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>

      <Card onPress={() => navigation.navigate('BhxhReminder72')} style={styles.navRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Nhắc kiểm tra hằng tháng</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Ngày 20 mỗi tháng</AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>
    </ScreenContainer>
  );
};

// 66 · Nhập quá trình BHXH
export const InputBhxh66: React.FC<NativeStackScreenProps<RootStackParamList, 'InputBhxh66'>> = ({
  navigation,
}) => {
  const [bhxhCode, setBhxhCode] = useState('7924081924');
  const [totalMonths, setTotalMonths] = useState('40');

  return (
    <ScreenContainer
      header={<ScreenHeader title="Nhập quá trình BHXH" onBack={() => navigation.goBack()} badgeText="66/80" />}
      footer={
        <AppButton
          label="Kiểm tra dữ liệu vừa nhập"
          onPress={() => navigation.navigate('CheckBhxhData67')}
        />
      }
    >
      <InfoBanner text="Không cần mật khẩu VssID. Bạn chỉ cần xem mã số BHXH và số tháng đã đóng trên màn hình VssID." />
      <View style={{ gap: 6 }}>
        <AppText variant="subhead" color={Colors.ink2}>Mã số BHXH (10 chữ số)</AppText>
        <TextInput value={bhxhCode} onChangeText={setBhxhCode} keyboardType="number-pad" style={styles.inputBox} />
      </View>
      <View style={{ gap: 6 }}>
        <AppText variant="subhead" color={Colors.ink2}>Tổng số tháng đã ghi nhận trên VssID</AppText>
        <TextInput value={totalMonths} onChangeText={setTotalMonths} keyboardType="number-pad" style={styles.inputBox} />
      </View>
    </ScreenContainer>
  );
};

// 67 · Kiểm tra dữ liệu BHXH
export const CheckBhxhData67: React.FC<NativeStackScreenProps<RootStackParamList, 'CheckBhxhData67'>> = ({
  navigation,
}) => {
  const { showToast } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Kiểm tra dữ liệu BHXH" onBack={() => navigation.goBack()} badgeText="67/80" />}
      footer={
        <AppButton
          label="Lưu vào hồ sơ BHXH"
          onPress={() => {
            showToast('Đã cập nhật quá trình BHXH');
            navigation.replace('SavedBhxh68');
          }}
        />
      }
    >
      <Card style={{ gap: 10 }}>
        <StatusBadge label="Phát hiện 3 tháng lệch" tone="danger" />
        <AppText variant="title3">Kết quả đối chiếu với phiếu lương</AppText>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Phiếu lương đã trừ</AppText>
          <AppText variant="headline">44 tháng</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>VssID ghi nhận</AppText>
          <AppText variant="headline" color={Colors.primary}>40 tháng</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Tháng chưa nộp (06, 07, 08/2026)</AppText>
          <AppText variant="headline" color={Colors.danger}>1.764.000đ</AppText>
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 68 · Đã lưu quá trình BHXH
export const SavedBhxh68: React.FC<NativeStackScreenProps<RootStackParamList, 'SavedBhxh68'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Đã lưu quá trình BHXH" onBack={() => navigation.navigate('BhxhProfile65')} badgeText="68/80" />}
      footer={<AppButton label="Về Hồ sơ BHXH" onPress={() => navigation.navigate('BhxhProfile65')} />}
    >
      <Card tone="soft" style={{ alignItems: 'center', paddingVertical: 32, gap: 10 }}>
        <View style={styles.circleCheck}>
          <Check size={28} color="#FFFFFF" strokeWidth={2.5} />
        </View>
        <AppText variant="title2" color={Colors.primary}>Đã lưu dữ liệu BHXH</AppText>
        <AppText variant="subhead" color={Colors.ink2} align="center">
          Hồ sơ 40/44 tháng của bạn đã được lưu an toàn trên thiết bị.
        </AppText>
      </Card>
    </ScreenContainer>
  );
};

// 69 · Lịch sử đóng BHXH
export const BhxhHistory69: React.FC<NativeStackScreenProps<RootStackParamList, 'BhxhHistory69'>> = ({
  navigation,
}) => {
  const years = [
    { year: '2026', paid: 6, unpaid: 3, pending: 1, company: 'Cty TNHH May Thành Phát' },
    { year: '2025', paid: 12, unpaid: 0, pending: 0, company: 'Cty TNHH May Thành Phát' },
    { year: '2024', paid: 12, unpaid: 0, pending: 0, company: 'Cty TNHH May Thành Phát' },
    { year: '2023', paid: 10, unpaid: 0, pending: 0, company: 'Cty TNHH May Thành Phát' },
  ];
  return (
    <ScreenContainer
      header={<ScreenHeader title="Lịch sử đóng BHXH" onBack={() => navigation.goBack()} badgeText="69/80" />}
    >
      {years.map((y) => (
        <Card
          key={y.year}
          onPress={() => navigation.navigate('BhxhMonthDetail29', { month: 6, year: Number(y.year) })}
          style={{ gap: 6 }}
        >
          <View style={styles.kvRow}>
            <AppText variant="title3">Năm {y.year}</AppText>
            <StatusBadge
              label={y.unpaid > 0 ? `${y.unpaid} tháng chưa nộp` : `Đủ ${y.paid} tháng`}
              tone={y.unpaid > 0 ? 'danger' : 'success'}
            />
          </View>
          <AppText variant="footnote" color={Colors.ink2}>{y.company}</AppText>
        </Card>
      ))}
    </ScreenContainer>
  );
};

// 70 · Bằng chứng của tôi
export const MyEvidence70: React.FC<NativeStackScreenProps<RootStackParamList, 'MyEvidence70'>> = ({
  navigation,
}) => {
  const { evidence } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Bằng chứng của tôi" onBack={() => navigation.goBack()} badgeText="70/80" />}
    >
      <InfoBanner text="Tất cả bằng chứng được lưu ngoại tuyến trên điện thoại. Chỉ chia sẻ khi bạn đồng ý gửi hồ sơ." />
      {evidence.map((e) => (
        <Card
          key={e.id}
          onPress={() => navigation.navigate('EvidenceDetail71', { evidenceId: e.id })}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}
        >
          <View style={styles.iconBox}>
            <Camera size={20} color={Colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="headline" style={{ fontSize: 15 }}>{e.title}</AppText>
            <AppText variant="footnote" color={Colors.ink3}>{e.category} · {e.date}</AppText>
          </View>
          <ChevronRight size={18} color={Colors.ink3} />
        </Card>
      ))}
    </ScreenContainer>
  );
};

// 71 · Chi tiết bằng chứng
export const EvidenceDetail71: React.FC<NativeStackScreenProps<RootStackParamList, 'EvidenceDetail71'>> = ({
  navigation,
  route,
}) => {
  const { evidence } = useAppState();
  const item = evidence.find((e) => e.id === route.params?.evidenceId) || evidence[0];
  return (
    <ScreenContainer
      header={<ScreenHeader title="Chi tiết bằng chứng" onBack={() => navigation.goBack()} badgeText="71/80" />}
      footer={<AppButton label="Đính kèm vào đề nghị" onPress={() => navigation.navigate('WriteRequest31')} />}
    >
      <Card style={{ gap: 12 }}>
        <StatusBadge label={item.category} tone="brand" />
        <AppText variant="title2">{item.title}</AppText>
        <View style={styles.previewPlaceholder}>
          <ShieldCheck size={34} color={Colors.primary} />
          <AppText variant="footnote" color={Colors.ink2}>Bản lưu xác thực · {item.date}</AppText>
        </View>
        <AppText variant="subhead" color={Colors.ink2}>{item.summary}</AppText>
      </Card>
    </ScreenContainer>
  );
};

// 72 · Nhắc kiểm tra BHXH
export const BhxhReminder72: React.FC<NativeStackScreenProps<RootStackParamList, 'BhxhReminder72'>> = ({
  navigation,
}) => {
  const [enabled, setEnabled] = useState(true);
  const { showToast } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Nhắc kiểm tra BHXH" onBack={() => navigation.goBack()} badgeText="72/80" />}
    >
      <Card style={styles.kvRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Nhắc vào ngày 20 hằng tháng</AppText>
          <AppText variant="footnote" color={Colors.ink3}>Đối chiếu VssID sau kỳ nộp bảo hiểm</AppText>
        </View>
        <BrandSwitch
          value={enabled}
          onValueChange={(v) => {
            setEnabled(v);
            showToast(v ? 'Đã bật nhắc kiểm tra BHXH ngày 20' : 'Đã tắt nhắc BHXH');
          }}
        />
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
    height: 52,
    fontFamily: Typography.body.fontFamily,
    fontSize: 16,
    color: Colors.ink,
  },
  kvRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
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
  previewPlaceholder: {
    height: 150,
    borderRadius: 14,
    backgroundColor: Colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
});
