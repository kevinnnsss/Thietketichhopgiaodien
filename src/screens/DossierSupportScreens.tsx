import React, { useMemo, useState } from 'react';
import { View, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChevronRight, Check, HelpCircle, Shield, Database } from 'lucide-react-native';
import { RootStackParamList, SCREEN_CATALOG } from '../types/navigation';
import { Colors, Radius, Typography } from '../theme/tokens';
import {
  AppButton,
  AppText,
  BottomTabBarInline,
  BrandSwitch,
  Card,
  ConfirmModal,
  InfoBanner,
  ScreenContainer,
  ScreenHeader,
  StatusBadge,
} from '../components/Primitives';
import { useAppState } from '../context/AppStateContext';

// 73 · Hồ sơ đề nghị
export const RequestDossier73: React.FC<NativeStackScreenProps<RootStackParamList, 'RequestDossier73'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="FairWork" onBack={() => navigation.goBack()} badgeText="73/100" />}
      footer={
        <View>
          <View style={{ paddingHorizontal: 20, paddingBottom: 12 }}>
            <AppButton label="Xem hồ sơ tháng 11" onPress={() => navigation.navigate('DossierDetail74')} />
          </View>
          <BottomTabBarInline
            active="HomeTab"
            onSelect={(tab) => navigation.navigate('MainTabs', { initialTab: tab })}
          />
        </View>
      }
    >
      <View style={{ gap: 4 }}>
        <AppText variant="overline" color={Colors.primary}>CÁC VẤN ĐỀ ĐANG THEO DÕI</AppText>
        <AppText variant="title1">Hồ sơ đề nghị</AppText>
      </View>

      <Card tone="brand" style={{ gap: 6 }}>
        <AppText variant="subhead" color="rgba(255,255,255,0.85)">Đề nghị tháng 11</AppText>
        <AppText variant="display" color="#FFFFFF" style={{ fontSize: 32 }}>
          269.231đ
        </AppText>
        <AppText variant="footnote" color="rgba(255,255,255,0.85)">
          Tiền tăng ca tháng 10 trong hồ sơ
        </AppText>
      </Card>

      <Card onPress={() => navigation.navigate('RequestTracker34')} style={styles.navRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Đề nghị tháng 11</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Tiền tăng ca & BHXH · Gửi ngày 21/11</AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>

      <Card onPress={() => navigation.navigate('BhxhMonthDetail29', { month: 6, year: 2026 })} style={styles.navRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">BHXH tháng 06, 07, 08</AppText>
          <AppText variant="footnote" color={Colors.ink2}>3 tháng cần kiểm tra khoản đóng</AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>

      <Card onPress={() => navigation.navigate('MyEvidence70')} style={styles.navRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Bằng chứng liên quan</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Bảng đối chiếu và phiếu lương</AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>

      <Card onPress={() => navigation.navigate('FollowUpReminder75')} style={styles.navRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Nhắc theo dõi</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Hạn phản hồi 28/11 · Nhắc lúc 08:00</AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>
    </ScreenContainer>
  );
};

// 74 · Chi tiết hồ sơ
export const DossierDetail74: React.FC<NativeStackScreenProps<RootStackParamList, 'DossierDetail74'>> = ({
  navigation,
}) => {
  const { requestState } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Chi tiết hồ sơ" onBack={() => navigation.goBack()} badgeText="74/80" />}
      footer={<AppButton label="Ghi nhận đã trả bù" onPress={() => navigation.navigate('BackpayReceived76')} />}
    >
      <Card style={{ gap: 10 }}>
        <StatusBadge label={requestState.status} tone="warn" />
        <AppText variant="title2">Hồ sơ tháng 11/2026</AppText>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Nơi nhận</AppText>
          <AppText variant="headline" style={{ fontSize: 14 }}>{requestState.recipient}</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Khoản tiền lương đề nghị</AppText>
          <AppText variant="headline">269.231đ</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>BHXH chưa ghi nhận</AppText>
          <AppText variant="headline">3 tháng (1.764.000đ)</AppText>
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 75 · Nhắc theo dõi đề nghị
export const FollowUpReminder75: React.FC<NativeStackScreenProps<RootStackParamList, 'FollowUpReminder75'>> = ({
  navigation,
}) => {
  const [remind, setRemind] = useState(true);
  const { showToast } = useAppState();
  return (
    <ScreenContainer
      header={<ScreenHeader title="Nhắc theo dõi đề nghị" onBack={() => navigation.goBack()} badgeText="75/80" />}
    >
      <Card style={styles.kvRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Nhắc hạn phản hồi (28/11)</AppText>
          <AppText variant="footnote" color={Colors.ink3}>Thông báo lúc 08:00 sáng</AppText>
        </View>
        <BrandSwitch
          value={remind}
          onValueChange={(v) => {
            setRemind(v);
            showToast(v ? 'Đã đặt nhắc lúc 08:00 ngày 28/11' : 'Đã tắt nhắc theo dõi');
          }}
        />
      </Card>
    </ScreenContainer>
  );
};

// 76 · Đã nhận khoản trả bù
export const BackpayReceived76: React.FC<NativeStackScreenProps<RootStackParamList, 'BackpayReceived76'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Đã nhận khoản trả bù" onBack={() => navigation.goBack()} badgeText="76/80" />}
      footer={<AppButton label="Về Trang chủ" onPress={() => navigation.navigate('MainTabs', { initialTab: 'HomeTab' })} />}
    >
      <Card tone="soft" style={{ alignItems: 'center', paddingVertical: 32, gap: 10 }}>
        <View style={styles.circleCheck}>
          <Check size={28} color="#FFFFFF" strokeWidth={2.5} />
        </View>
        <AppText variant="title2" color={Colors.primary}>Hoàn tất trả bù 269.231đ</AppText>
        <AppText variant="subhead" color={Colors.ink2} align="center">
          Khoản chênh lệch tăng ca tháng 10 đã được công ty xác nhận chi trả bổ sung. Hồ sơ được lưu vào lịch sử đối chiếu.
        </AppText>
      </Card>
    </ScreenContainer>
  );
};

// 77 · Trung tâm hỗ trợ
export const SupportCenter77: React.FC<NativeStackScreenProps<RootStackParamList, 'SupportCenter77'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Trung tâm hỗ trợ" onBack={() => navigation.goBack()} badgeText="77/80" />}
    >
      <Card onPress={() => navigation.navigate('ReconcileGuide78')} style={styles.navRow}>
        <View style={styles.iconBox}><HelpCircle size={20} color={Colors.primary} /></View>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Hướng dẫn đối chiếu phiếu lương</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Cách chụp rõ nét & kiểm tra hệ số</AppText>
        </View>
        <ChevronRight size={18} color={Colors.ink3} />
      </Card>
      <Card onPress={() => navigation.navigate('LegalArt98_39')} style={styles.navRow}>
        <View style={styles.iconBox}><Shield size={20} color={Colors.primary} /></View>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Điều 98 Bộ luật Lao động</AppText>
          <AppText variant="footnote" color={Colors.ink2}>150% · 200% · 300% & ca đêm +30%</AppText>
        </View>
        <ChevronRight size={18} color={Colors.ink3} />
      </Card>
      <Card onPress={() => navigation.navigate('DataManagement79')} style={styles.navRow}>
        <View style={styles.iconBox}><Database size={20} color={Colors.primary} /></View>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Quản lý dữ liệu cá nhân</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Sao lưu hoặc xoá dữ liệu trên máy</AppText>
        </View>
        <ChevronRight size={18} color={Colors.ink3} />
      </Card>
    </ScreenContainer>
  );
};

// 78 · Hướng dẫn đối chiếu
export const ReconcileGuide78: React.FC<NativeStackScreenProps<RootStackParamList, 'ReconcileGuide78'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Hướng dẫn đối chiếu" onBack={() => navigation.goBack()} badgeText="78/80" />}
      footer={<AppButton label="Thử chụp phiếu lương ngay" onPress={() => navigation.navigate('ScanFrame18')} />}
    >
      <Card style={{ gap: 12 }}>
        <AppText variant="headline">Bước 1 · Ghi giờ tan ca mỗi ngày</AppText>
        <AppText variant="subhead" color={Colors.ink2}>Chỉ mất 10 giây, kèm ảnh bảng chấm công tổ may nếu có.</AppText>
        <AppText variant="headline">Bước 2 · Chụp phiếu lương cuối tháng</AppText>
        <AppText variant="subhead" color={Colors.ink2}>Giữ thẳng điện thoại ở nơi đủ sáng. Kiểm tra dòng nào có viền cam.</AppText>
        <AppText variant="headline">Bước 3 · Gửi đề nghị lịch sự</AppText>
        <AppText variant="subhead" color={Colors.ink2}>Xuất bảng đối chiếu PDF 2 trang gửi Nhân sự hoặc Công đoàn cơ sở.</AppText>
      </Card>
    </ScreenContainer>
  );
};

// 79 · Quản lý dữ liệu
export const DataManagement79: React.FC<NativeStackScreenProps<RootStackParamList, 'DataManagement79'>> = ({
  navigation,
}) => {
  const { resetAllData } = useAppState();
  const [confirm, setConfirm] = useState(false);

  return (
    <ScreenContainer
      header={<ScreenHeader title="Quản lý dữ liệu" onBack={() => navigation.goBack()} badgeText="79/80" />}
    >
      <InfoBanner text="Mọi dữ liệu của bạn được lưu trực tiếp trong bộ nhớ điện thoại, không tải lên máy chủ." />
      <AppButton label="Sao lưu dữ liệu (Mã hoá cục bộ)" onPress={() => navigation.navigate('BackupData96')} />
      <AppButton label="Khôi phục từ bản sao lưu" variant="secondary" onPress={() => navigation.navigate('RestoreData99')} />
      <AppButton label="Xuất toàn bộ dữ liệu (.zip / PDF)" variant="soft" onPress={() => navigation.navigate('ExportComplete80')} />
      <AppButton label="Xoá toàn bộ dữ liệu trên máy" variant="danger" onPress={() => setConfirm(true)} />
      <ConfirmModal
        visible={confirm}
        title="Xác nhận xoá dữ liệu?"
        message="Tất cả giờ công, phiếu lương và hồ sơ BHXH sẽ được khôi phục về mặc định."
        confirmLabel="Xoá"
        danger
        onConfirm={() => {
          resetAllData();
          setConfirm(false);
        }}
        onCancel={() => setConfirm(false)}
      />
    </ScreenContainer>
  );
};

// 80 · Xuất dữ liệu hoàn tất
export const ExportComplete80: React.FC<NativeStackScreenProps<RootStackParamList, 'ExportComplete80'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Xuất dữ liệu hoàn tất" onBack={() => navigation.goBack()} badgeText="80/80" />}
      footer={<AppButton label="Quay lại Trang chủ" onPress={() => navigation.navigate('MainTabs', { initialTab: 'HomeTab' })} />}
    >
      <Card tone="soft" style={{ alignItems: 'center', paddingVertical: 32, gap: 10 }}>
        <View style={styles.circleCheck}>
          <Check size={28} color="#FFFFFF" strokeWidth={2.5} />
        </View>
        <AppText variant="title2" color={Colors.primary}>Đã xuất tệp sao lưu thành công</AppText>
        <AppText variant="subhead" color={Colors.ink2} align="center">
          File `FairWork_Backup_2026_11.zip` đã được lưu vào thư mục Tệp trên điện thoại của bạn.
        </AppText>
      </Card>
    </ScreenContainer>
  );
};

// Interactive Directory of all 80 coded screens
export const ScreenDirectory: React.FC<NativeStackScreenProps<RootStackParamList, 'ScreenDirectory'>> = ({
  navigation,
}) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SCREEN_CATALOG;
    return SCREEN_CATALOG.filter(
      (s) =>
        s.code.includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.section.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <ScreenContainer
      header={<ScreenHeader title="100 Màn hình FairWork" onBack={() => navigation.goBack()} badgeText="100/100" />}
    >
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Tìm theo số (01–100) hoặc tên màn hình..."
        placeholderTextColor={Colors.ink3}
        style={styles.searchBox}
      />
      <Card style={{ gap: 6 }}>
        {filtered.map((item, idx) => (
          <View key={item.code}>
            <TouchableOpacity
              onPress={() =>
                (navigation.navigate as (name: string, params?: Record<string, unknown>) => void)(
                  item.route,
                  item.params
                )
              }
              style={styles.dirRow}
            >
              <View style={styles.codePill}>
                <AppText variant="caption" color={Colors.primary} style={{ fontFamily: Typography.headline.fontFamily }}>
                  {item.code}
                </AppText>
              </View>
              <View style={{ flex: 1 }}>
                <AppText variant="headline" style={{ fontSize: 14 }}>{item.title}</AppText>
                <AppText variant="caption" color={Colors.ink3}>{item.section}</AppText>
              </View>
              <ChevronRight size={16} color={Colors.ink3} />
            </TouchableOpacity>
            {idx < filtered.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </Card>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  navRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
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
  searchBox: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    height: 48,
    fontFamily: Typography.subhead.fontFamily,
    fontSize: 15,
    color: Colors.ink,
  },
  dirRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
  },
  codePill: {
    width: 34,
    height: 28,
    borderRadius: 8,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: { height: 1, backgroundColor: Colors.line },
});
