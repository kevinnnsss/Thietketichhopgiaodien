import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Bell,
  Sun,
  Clock,
  Receipt,
  ShieldAlert,
  Check,
  ChevronRight,
  ChevronLeft,
  Share2,
  Camera,
  Plus,
  Minus,
  Edit3,
  Trash2,
  Lock,
  Upload,
  Scale,
  MoreHorizontal,
  MessageSquare,
  CheckCheck,
  Calendar as CalendarIcon,
  Search,
  Database,
  Play,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { RootStackParamList } from '../types/navigation';
import { Colors, Radius, Typography } from '../theme/tokens';
import { FairTimeLogo } from '../components/FairTimeLogo';
import {
  AppButton,
  AppText,
  BrandSwitch,
  Card,
  ConfirmModal,
  EndOvertimeModal,
  ListRow,
  ScreenContainer,
  ScreenHeader,
  StatusBadge,
} from '../components/Primitives';
import { useAppState } from '../context/AppStateContext';
import { formatVND, ShiftActionState } from '../data/mockData';

// 09 · Nhắc ghi giờ · Màn hình khoá
export const LockReminder09: React.FC<NativeStackScreenProps<RootStackParamList, 'LockReminder09'>> = ({
  navigation,
}) => {
  const { setShiftActionState } = useAppState();
  return (
    <LinearGradient
      colors={['#0E3A2F', '#071F19']}
      style={{ flex: 1, paddingHorizontal: 20, justifyContent: 'space-between', paddingTop: 68, paddingBottom: 40 }}
    >
      <View style={{ alignItems: 'center', gap: 6 }}>
        <AppText variant="subhead" color="rgba(255,255,255,0.75)">
          Thứ Bảy, 21 tháng 11
        </AppText>
        <AppText variant="display" color={Colors.onDark} style={{ fontSize: 64, lineHeight: 72 }}>
          17:02
        </AppText>
      </View>

      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => {
          setShiftActionState('overtime');
          navigation.navigate('LogHours11', { dateKey: '2026-11-21' });
        }}
        style={styles.lockNotification}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <FairTimeLogo size={32} variant="brand" />
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <AppText variant="caption" color={Colors.onDark} style={{ fontFamily: Typography.headline.fontFamily }}>
                FairWork
              </AppText>
              <AppText variant="caption" color="rgba(255,255,255,0.7)">
                bây giờ
              </AppText>
            </View>
            <AppText variant="headline" color={Colors.onDark} style={{ fontSize: 15, marginTop: 2 }}>
              Tan ca rồi · Hôm nay có tăng ca không?
            </AppText>
            <AppText variant="footnote" color="rgba(255,255,255,0.82)" style={{ marginTop: 2 }}>
              Chạm để bật đếm giờ tăng ca hoặc ghi nhanh trong 10 giây.
            </AppText>
          </View>
        </View>
      </TouchableOpacity>

      <View style={{ gap: 10 }}>
        <AppButton
          label="Mở ghi giờ hôm nay"
          onPress={() => navigation.navigate('LogHours11', { dateKey: '2026-11-21' })}
        />
        <AppButton
          label="Quay lại Trang chủ"
          variant="text"
          onPress={() => navigation.goBack()}
        />
      </View>
    </LinearGradient>
  );
};

// 10 / 10a / 10b / 12 · Trang chủ với 4 trạng thái chấm công một chạm
export const HomeScreen10: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {
    profile,
    novemberStats,
    workLogs,
    unreadCount,
    shiftActionState,
    setShiftActionState,
    endOtModalVisible,
    setEndOtModalVisible,
    saveWorkLog,
    hourlyRate,
    showToast,
  } = useAppState();
  const todayLog = workLogs['2026-11-21'];

  const stateLabels: Array<{ key: ShiftActionState; label: string }> = [
    { key: 'not_started', label: '10a Chưa vào ca' },
    { key: 'working', label: '10 Đang làm' },
    { key: 'overtime', label: '10b Tăng ca' },
    { key: 'saved', label: '12 Đã lưu' },
  ];

  const handleQuickAction = () => {
    if (shiftActionState === 'not_started') {
      setShiftActionState('working');
      showToast('Đã chấm vào ca lúc 07:30');
    } else if (shiftActionState === 'working') {
      setShiftActionState('overtime');
      showToast('Đang tính giờ tăng ca từ 16:30');
    } else if (shiftActionState === 'overtime') {
      setEndOtModalVisible(true);
    } else {
      navigation.navigate('LogHours11', { dateKey: '2026-11-21' });
    }
  };

  return (
    <ScreenContainer>
      {/* Top Greeting Row */}
      <View style={styles.homeTopRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="footnote" color={Colors.ink3}>
            Thứ Bảy, 21 tháng 11
          </AppText>
          <AppText variant="title2" style={{ marginTop: 2 }}>
            Chào {profile.shortName}
          </AppText>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate('UtilitiesHub41')}
          style={styles.utilPill}
        >
          <AppText variant="caption" color={Colors.primary} style={{ fontFamily: Typography.headline.fontFamily }}>
            Tiện ích FairWork
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('Notifications15')}
          style={styles.iconCircle}
        >
          <Bell size={20} color={Colors.ink} />
          {unreadCount > 0 && <View style={styles.redDot} />}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('AccountSettings16')}
          style={styles.avatarCircle}
        >
          <AppText variant="caption" color={Colors.primary} style={{ fontFamily: Typography.headline.fontFamily }}>
            {profile.initials}
          </AppText>
        </TouchableOpacity>
      </View>

      {/* Quick 4-state Shift Switcher (mirrors Figma 10a -> 10 -> 10b -> 12) */}
      <View style={styles.stateBar}>
        {stateLabels.map((item) => {
          const active = shiftActionState === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              onPress={() => setShiftActionState(item.key)}
              style={[styles.statePill, active && styles.statePillActive]}
            >
              <AppText
                variant="caption"
                color={active ? Colors.primary : Colors.ink3}
                style={{ fontSize: 10.5, fontFamily: active ? Typography.headline.fontFamily : Typography.caption.fontFamily }}
                numberOfLines={1}
              >
                {item.label}
              </AppText>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Emerald Salary Hero Card */}
      <LinearGradient
        colors={[Colors.primary, Colors.primaryDeep]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.salaryHeroCard}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <AppText variant="subhead" color="rgba(255,255,255,0.86)">
            Lương tạm tính tháng 11
          </AppText>
          <View style={styles.onDarkBadge}>
            <AppText variant="caption" color={Colors.onDark}>
              {shiftActionState === 'saved' ? 'Đã cộng tăng ca' : 'Đến hôm nay'}
            </AppText>
          </View>
        </View>

        <AppText variant="display" color={Colors.onDark} style={{ marginTop: 8 }}>
          {formatVND(novemberStats.estimatedSalary)}
        </AppText>

        <View style={styles.heroProgressTrack}>
          <View
            style={[
              styles.heroProgressFill,
              { width: `${Math.min(100, Math.round((novemberStats.workDaysCount / profile.standardDays) * 100))}%` },
            ]}
          />
        </View>

        <View style={{ flexDirection: 'row', marginTop: 16 }}>
          <View style={{ flex: 1 }}>
            <AppText variant="title3" color={Colors.onDark}>
              {novemberStats.workDaysCount}/{profile.standardDays}
            </AppText>
            <AppText variant="caption" color="rgba(255,255,255,0.75)">
              ngày công
            </AppText>
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="title3" color={Colors.onDark}>
              {novemberStats.totalOtHours} giờ
            </AppText>
            <AppText variant="caption" color="rgba(255,255,255,0.75)">
              tăng ca
            </AppText>
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="title3" color={Colors.onDark}>
              05/12
            </AppText>
            <AppText variant="caption" color="rgba(255,255,255,0.75)">
              ngày nhận lương
            </AppText>
          </View>
        </View>
      </LinearGradient>

      {/* Today Card reflecting 4 states (10a / 10 / 10b / 12) */}
      <Card style={{ gap: 14 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <AppText variant="title3">Hôm nay</AppText>
          <AppText variant="footnote" color={Colors.ink3}>
            {profile.team}
          </AppText>
        </View>

        {shiftActionState === 'not_started' ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={[styles.squareIcon, { backgroundColor: Colors.primarySoft }]}>
              <Play size={20} color={Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="headline" style={{ fontSize: 15 }}>
                Chưa chấm vào ca hôm nay
              </AppText>
              <AppText variant="footnote" color={Colors.ink3}>
                Ca mặc định: {profile.shiftStart} – {profile.shiftEnd}
              </AppText>
            </View>
            <TouchableOpacity onPress={handleQuickAction} style={styles.quickLogBtn}>
              <AppText variant="headline" color={Colors.onDark} style={{ fontSize: 13.5 }}>
                Vào ca
              </AppText>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('DayDetail14', { dateKey: '2026-11-21' })}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}
          >
            <View style={[styles.squareIcon, { backgroundColor: Colors.primarySoft }]}>
              <Sun size={20} color={Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="headline" style={{ fontSize: 15 }}>
                {todayLog?.shiftType || 'Ca ngày'} · {todayLog?.startTime || '07:30'} – {todayLog?.endTime || '16:30'}
              </AppText>
              <AppText variant="footnote" color={Colors.ink3}>
                {shiftActionState === 'working'
                  ? 'Đang trong ca ngày · Chạm Ra ca khi tan ca'
                  : `${todayLog?.regularHours || 8} giờ chính · đã ghi lúc ${todayLog?.loggedAt || '16:42'}`}
              </AppText>
            </View>
            <Check size={20} color={Colors.success} strokeWidth={2.5} />
          </TouchableOpacity>
        )}

        <View style={styles.divider} />

        {shiftActionState === 'overtime' ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={[styles.squareIcon, { backgroundColor: Colors.warnSoft }]}>
              <Clock size={20} color={Colors.warn} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="headline" color={Colors.warn} style={{ fontSize: 15 }}>
                Đang tăng ca · 02:34:18
              </AppText>
              <AppText variant="footnote" color={Colors.ink2}>
                Hệ số ngày thường 150% · Chạm Kết thúc khi về
              </AppText>
            </View>
            <TouchableOpacity
              onPress={() => setEndOtModalVisible(true)}
              style={[styles.quickLogBtn, { backgroundColor: '#C26A0A' }]}
            >
              <AppText variant="headline" color="#FFFFFF" style={{ fontSize: 13 }}>
                Kết thúc
              </AppText>
            </TouchableOpacity>
          </View>
        ) : shiftActionState === 'saved' || (todayLog?.otHours || 0) > 0 ? (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('LogHours11', { dateKey: '2026-11-21' })}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}
          >
            <View style={[styles.squareIcon, { backgroundColor: Colors.successSoft }]}>
              <Clock size={20} color={Colors.success} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="headline" style={{ fontSize: 15 }}>
                Tăng ca {todayLog?.otHours || 3} giờ · {todayLog?.otRate || 150}%
              </AppText>
              <AppText variant="footnote" color={Colors.success}>
                Đã lưu · +{formatVND((todayLog?.otHours || 3) * Math.round(hourlyRate * ((todayLog?.otRate || 150) / 100)))}
              </AppText>
            </View>
            <StatusBadge label="Đã lưu" tone="success" />
          </TouchableOpacity>
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={[styles.squareIcon, { backgroundColor: Colors.warnSoft }]}>
              <Clock size={20} color={Colors.warn} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="headline" style={{ fontSize: 15 }}>
                Có tăng ca hôm nay?
              </AppText>
              <AppText variant="footnote" color={Colors.ink3}>
                Ghi ngay để không quên
              </AppText>
            </View>
            <TouchableOpacity
              onPress={() => navigation.navigate('LogHours11', { dateKey: '2026-11-21' })}
              style={styles.quickLogBtn}
            >
              <AppText variant="headline" color={Colors.onDark} style={{ fontSize: 14 }}>
                + Ghi giờ
              </AppText>
            </TouchableOpacity>
          </View>
        )}
      </Card>

      {/* Action Items */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <AppText variant="title3">Cần bạn xem</AppText>
        <AppText variant="footnote" color={Colors.ink3}>2 việc</AppText>
      </View>

      <Card onPress={() => navigation.navigate('CompareResult24', { payslipId: 't10' })} style={styles.actionCardRow}>
        <View style={[styles.squareIcon, { backgroundColor: Colors.warnSoft }]}>
          <Receipt size={20} color={Colors.warn} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="footnote" color={Colors.ink3}>Phiếu lương tháng 10</AppText>
          <AppText variant="headline" style={{ fontSize: 15 }}>Có thể thiếu 269.231đ</AppText>
        </View>
        <ChevronRight size={18} color={Colors.ink3} />
      </Card>

      <Card onPress={() => navigation.navigate('MainTabs', { initialTab: 'BhxhTab' })} style={styles.actionCardRow}>
        <View style={[styles.squareIcon, { backgroundColor: Colors.dangerSoft }]}>
          <ShieldAlert size={20} color={Colors.danger} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="footnote" color={Colors.ink3}>Bảo hiểm xã hội</AppText>
          <AppText variant="headline" style={{ fontSize: 15 }}>3 tháng chưa được ghi nhận</AppText>
        </View>
        <ChevronRight size={18} color={Colors.ink3} />
      </Card>

      <Card onPress={() => navigation.navigate('ScreenDirectory')} tone="soft" style={styles.actionCardRow}>
        <View style={[styles.squareIcon, { backgroundColor: Colors.surface }]}>
          <CalendarIcon size={20} color={Colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="headline" color={Colors.primary} style={{ fontSize: 15 }}>
            Bản đồ 100 màn hình FairWork
          </AppText>
          <AppText variant="footnote" color={Colors.ink2}>
            Xem & chuyển nhanh đến mọi màn hình (01–100)
          </AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>

      {/* 11 · Kết thúc tăng ca modal */}
      <EndOvertimeModal
        visible={endOtModalVisible}
        onClose={() => setEndOtModalVisible(false)}
        onSaveNow={() => {
          setEndOtModalVisible(false);
          saveWorkLog({
            dateKey: '2026-11-21',
            dayLabel: 'Thứ Bảy, 21/11',
            shiftType: 'Ca ngày',
            startTime: '07:30',
            endTime: '19:30',
            breakMinutes: 60,
            regularHours: 8,
            otHours: 3,
            otRate: 150,
            status: 'worked',
            note: 'Tăng ca theo lệnh tổ trưởng, đơn hàng gấp',
            photoCount: 1,
            loggedAt: '19:32',
          });
          showToast('Đã lưu 3 giờ tăng ca (+121.154đ)');
          navigation.navigate('HomeSaved12');
        }}
        onEditHours={() => {
          setEndOtModalVisible(false);
          navigation.navigate('LogHours11', { dateKey: '2026-11-21' });
        }}
      />
    </ScreenContainer>
  );
};

// 11b · Ghi giờ tay (bảng trượt)
export const LogHours11: React.FC<NativeStackScreenProps<RootStackParamList, 'LogHours11'>> = ({
  navigation,
  route,
}) => {
  const dateKey = route.params?.dateKey || '2026-11-21';
  const { workLogs, saveWorkLog, hourlyRate, showToast } = useAppState();
  const existing = workLogs[dateKey];

  const [shiftType, setShiftType] = useState<'Ca ngày' | 'Ca đêm'>(existing?.shiftType || 'Ca ngày');
  const [otHours, setOtHours] = useState<number>(existing?.otHours || 3);
  const [photoAdded, setPhotoAdded] = useState<boolean>((existing?.photoCount || 0) > 0);
  const [note, setNote] = useState(existing?.note || '');

  const rate = shiftType === 'Ca đêm' ? 200 : 150;
  const otPay = Math.round(otHours * hourlyRate * (rate / 100));
  const endHour = 16 + otHours;
  const endTimeStr = `${String(endHour).padStart(2, '0')}:30`;

  const handleSave = () => {
    saveWorkLog({
      dateKey,
      dayLabel: existing?.dayLabel || 'Thứ Bảy, 21/11',
      shiftType,
      startTime: shiftType === 'Ca ngày' ? '07:30' : '22:00',
      endTime: shiftType === 'Ca ngày' ? endTimeStr : '06:00',
      breakMinutes: 60,
      regularHours: 8,
      otHours,
      otRate: rate,
      status: 'worked',
      note: note || 'Tăng ca theo lệnh tổ trưởng',
      photoCount: photoAdded ? 1 : 0,
      loggedAt: '19:32',
    });
    showToast(`Đã lưu ngày công · +${formatVND(otPay)}`);
    navigation.replace('HomeSaved12');
  };

  return (
    <ScreenContainer
      header={
        <ScreenHeader
          title="Ghi giờ hôm nay"
          closeIcon
          onBack={() => navigation.goBack()}
        />
      }
      footer={<AppButton label="Lưu ngày công" onPress={handleSave} />}
    >
      <AppText variant="subhead" color={Colors.ink3}>
        {existing?.dayLabel || 'Thứ Bảy, 21/11/2026'} · Ngày thường
      </AppText>

      <View style={styles.segmentWrap}>
        {(['Ca ngày', 'Ca đêm'] as const).map((tab) => {
          const active = shiftType === tab;
          return (
            <TouchableOpacity
              key={tab}
              onPress={() => setShiftType(tab)}
              style={[styles.segmentBtn, active && styles.segmentBtnActive]}
            >
              <AppText variant="headline" color={active ? Colors.ink : Colors.ink2} style={{ fontSize: 15 }}>
                {tab}
              </AppText>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Card tone="sunken" style={{ flex: 1, padding: 14 }}>
          <AppText variant="footnote" color={Colors.ink3}>Vào ca</AppText>
          <AppText variant="title2" style={{ marginTop: 2 }}>
            {shiftType === 'Ca ngày' ? '07:30' : '22:00'}
          </AppText>
        </Card>
        <AppText variant="title3" color={Colors.ink3}>→</AppText>
        <Card
          style={{
            flex: 1,
            padding: 14,
            backgroundColor: Colors.primarySoft,
            borderWidth: 1.5,
            borderColor: Colors.primary,
          }}
        >
          <AppText variant="footnote" color={Colors.primary}>Ra ca</AppText>
          <AppText variant="title2" color={Colors.primary} style={{ marginTop: 2 }}>
            {shiftType === 'Ca ngày' ? endTimeStr : '06:00'}
          </AppText>
        </Card>
      </View>

      <Card style={{ gap: 12 }}>
        <View style={styles.kvRow}>
          <AppText variant="body" color={Colors.ink2}>Giờ làm chính</AppText>
          <AppText variant="headline">8 giờ</AppText>
        </View>
        <View style={styles.divider} />
        <View style={styles.kvRow}>
          <AppText variant="body" color={Colors.ink2}>Nghỉ giữa ca</AppText>
          <AppText variant="body" color={Colors.ink3}>- 1 giờ</AppText>
        </View>
        <View style={styles.divider} />
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <AppText variant="headline">Tăng ca · {rate}%</AppText>
            <AppText variant="subhead" color={Colors.success} style={{ fontFamily: Typography.headline.fontFamily, marginTop: 2 }}>
              ≈ {formatVND(otPay)}
            </AppText>
          </View>
          <View style={styles.stepperBox}>
            <TouchableOpacity
              onPress={() => setOtHours((h) => Math.max(0, h - 1))}
              style={styles.stepperBtn}
            >
              <Minus size={18} color={Colors.ink} />
            </TouchableOpacity>
            <AppText variant="headline" style={{ minWidth: 52, textAlign: 'center' }}>
              {otHours} giờ
            </AppText>
            <TouchableOpacity
              onPress={() => setOtHours((h) => Math.min(8, h + 1))}
              style={styles.stepperBtn}
            >
              <Plus size={18} color={Colors.ink} />
            </TouchableOpacity>
          </View>
        </View>
      </Card>

      <TouchableOpacity
        onPress={() => {
          setPhotoAdded((p) => !p);
          showToast(!photoAdded ? 'Đã đính kèm ảnh bảng chấm công' : 'Đã bỏ ảnh đính kèm');
        }}
        style={[
          styles.dashedBox,
          photoAdded && { borderColor: Colors.primary, backgroundColor: Colors.primarySoft },
        ]}
      >
        <View style={styles.rowMiniIcon}>
          <Camera size={20} color={photoAdded ? Colors.primary : Colors.ink2} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="headline" style={{ fontSize: 15 }}>
            {photoAdded ? 'Đã đính kèm 1 ảnh chấm công' : 'Thêm ảnh bảng chấm công'}
          </AppText>
          <AppText variant="footnote" color={Colors.ink3}>
            Không bắt buộc · giúp đối chiếu chắc chắn hơn
          </AppText>
        </View>
        <Plus size={18} color={Colors.ink2} />
      </TouchableOpacity>

      <TextInput
        value={note}
        onChangeText={setNote}
        placeholder="Ghi chú thêm (ví dụ: đơn hàng gấp tổ may 3)"
        placeholderTextColor={Colors.ink3}
        style={styles.noteInput}
      />
    </ScreenContainer>
  );
};

// 12 · Trang chủ · Đã lưu giờ
export const HomeSaved12: React.FC<NativeStackScreenProps<RootStackParamList, 'HomeSaved12'>> = ({
  navigation,
}) => {
  const { workLogs, novemberStats, profile, hourlyRate } = useAppState();
  const today = workLogs['2026-11-21'];
  const otPay = Math.round((today?.otHours || 3) * hourlyRate * ((today?.otRate || 150) / 100));

  return (
    <ScreenContainer
      header={<ScreenHeader title="Đã lưu giờ công" onBack={() => navigation.replace('MainTabs', { initialTab: 'HomeTab' })} />}
      footer={
        <View style={{ gap: 10 }}>
          <AppButton
            label="Về Trang chủ"
            onPress={() => navigation.replace('MainTabs', { initialTab: 'HomeTab' })}
          />
          <AppButton
            label="Xem chi tiết ngày 21/11"
            variant="secondary"
            onPress={() => navigation.replace('DayDetail14', { dateKey: '2026-11-21' })}
          />
        </View>
      }
    >
      <Card tone="soft" style={{ alignItems: 'center', paddingVertical: 24, gap: 10 }}>
        <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' }}>
          <Check size={28} color={Colors.onDark} strokeWidth={2.5} />
        </View>
        <AppText variant="title2" color={Colors.primary}>
          Đã ghi nhận ngày 21/11
        </AppText>
        <AppText variant="callout" color={Colors.ink2} align="center">
          + {today?.otHours || 3} giờ tăng ca ({today?.otRate || 150}%) · ước tính thêm{' '}
          <AppText variant="headline" color={Colors.primary}>
            +{formatVND(otPay)}
          </AppText>
        </AppText>
      </Card>

      <Card style={{ gap: 12 }}>
        <AppText variant="headline">Cập nhật tháng 11 của {profile.shortName}</AppText>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Lương tạm tính mới</AppText>
          <AppText variant="title3" color={Colors.primary}>{formatVND(novemberStats.estimatedSalary)}</AppText>
        </View>
        <View style={styles.divider} />
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Tổng giờ tăng ca tháng 11</AppText>
          <AppText variant="headline">{novemberStats.totalOtHours} giờ</AppText>
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 13 · Lịch ngày công (Month Calendar Nov 2026 + 3 larger stat cards)
export const CalendarScreen13: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { workLogs, novemberStats, showToast } = useAppState();
  const [selectedDay, setSelectedDay] = useState('2026-11-21');

  const calendarCells = [
    { day: 26, inMonth: false }, { day: 27, inMonth: false }, { day: 28, inMonth: false },
    { day: 29, inMonth: false }, { day: 30, inMonth: false }, { day: 31, inMonth: false },
    { day: 1, inMonth: true },
    ...Array.from({ length: 30 - 1 }, (_, i) => ({ day: i + 2, inMonth: true })),
    { day: 1, inMonth: false }, { day: 2, inMonth: false }, { day: 3, inMonth: false },
    { day: 4, inMonth: false }, { day: 5, inMonth: false }, { day: 6, inMonth: false },
  ];

  const selectedLog = workLogs[selectedDay];

  return (
    <ScreenContainer>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4 }}>
        <AppText variant="title1">Ngày công</AppText>
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('WeeklyShift42')}
            style={styles.utilPill}
          >
            <AppText variant="caption" color={Colors.primary} style={{ fontFamily: Typography.headline.fontFamily }}>
              Lịch ca
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => showToast('Đã chuẩn bị bản xuất lịch ngày công tháng 11')}
            style={styles.iconCircle}
          >
            <Share2 size={18} color={Colors.ink} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <TouchableOpacity
          onPress={() => navigation.navigate('CalendarOct36')}
          style={styles.iconCircle}
        >
          <ChevronLeft size={20} color={Colors.ink} />
        </TouchableOpacity>
        <View style={{ alignItems: 'center' }}>
          <AppText variant="headline">Tháng 11, 2026</AppText>
          <AppText variant="footnote" color={Colors.ink3}>Kỳ lương 01/11 – 30/11</AppText>
        </View>
        <View style={[styles.iconCircle, { opacity: 0.35 }]}>
          <ChevronRight size={20} color={Colors.ink3} />
        </View>
      </View>

      {/* 3 larger stat cards (per note.txt) */}
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Card style={styles.statBigCard}>
          <AppText variant="title1" style={{ fontSize: 26 }}>{novemberStats.workDaysCount}</AppText>
          <AppText variant="subhead" color={Colors.ink2} style={{ marginTop: 4 }}>ngày công</AppText>
        </Card>
        <Card style={styles.statBigCard}>
          <AppText variant="title1" color={Colors.primary} style={{ fontSize: 26 }}>{novemberStats.totalOtHours}h</AppText>
          <AppText variant="subhead" color={Colors.ink2} style={{ marginTop: 4 }}>tăng ca</AppText>
        </Card>
        <Card style={styles.statBigCard}>
          <AppText variant="title1" color={Colors.warn} style={{ fontSize: 26 }}>{novemberStats.leaveDaysCount}</AppText>
          <AppText variant="subhead" color={Colors.ink2} style={{ marginTop: 4 }}>ngày phép</AppText>
        </Card>
      </View>

      <Card style={{ paddingHorizontal: 10, paddingVertical: 14 }}>
        <View style={{ flexDirection: 'row', marginBottom: 8 }}>
          {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((d) => (
            <AppText
              key={d}
              variant="caption"
              color={d === 'CN' ? Colors.danger : Colors.ink3}
              align="center"
              style={{ flex: 1 }}
            >
              {d}
            </AppText>
          ))}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {calendarCells.map((cell, idx) => {
            const key = `2026-11-${String(cell.day).padStart(2, '0')}`;
            const log = cell.inMonth ? workLogs[key] : undefined;
            const isToday = cell.inMonth && key === '2026-11-21';
            const isSelected = cell.inMonth && key === selectedDay;
            const isLeave = log?.status === 'leave';

            return (
              <TouchableOpacity
                key={idx}
                disabled={!cell.inMonth}
                onPress={() => setSelectedDay(key)}
                style={styles.calCell}
              >
                <View
                  style={[
                    styles.calDayCircle,
                    isToday && { backgroundColor: Colors.primary },
                    !isToday && isSelected && { borderWidth: 1.5, borderColor: Colors.primary },
                    isLeave && { backgroundColor: Colors.warnSoft },
                  ]}
                >
                  <AppText
                    variant="subhead"
                    color={
                      !cell.inMonth
                        ? Colors.ink3
                        : isToday
                        ? Colors.onDark
                        : isLeave
                        ? Colors.warn
                        : Colors.ink
                    }
                    style={{
                      opacity: cell.inMonth ? 1 : 0.4,
                      fontFamily: isToday || isSelected ? Typography.headline.fontFamily : Typography.subhead.fontFamily,
                    }}
                  >
                    {cell.day}
                  </AppText>
                </View>
                <View style={{ height: 14, justifyContent: 'center' }}>
                  {log?.otHours ? (
                    <AppText variant="caption" color={Colors.primary} style={{ fontSize: 10 }}>
                      +{log.otHours}h
                    </AppText>
                  ) : isLeave ? (
                    <AppText variant="caption" color={Colors.warn} style={{ fontSize: 10 }}>
                      Phép
                    </AppText>
                  ) : log?.status === 'worked' ? (
                    <View style={{ width: 5, height: 5, borderRadius: 2.5, backgroundColor: Colors.success }} />
                  ) : null}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </Card>

      <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' }}>
        <View style={styles.legendItem}>
          <View style={{ width: 7, height: 7, borderRadius: 3.5, backgroundColor: Colors.success }} />
          <AppText variant="footnote" color={Colors.ink2}>Đi làm</AppText>
        </View>
        <View style={styles.legendItem}>
          <AppText variant="caption" color={Colors.primary}>+2h</AppText>
          <AppText variant="footnote" color={Colors.ink2}>Tăng ca</AppText>
        </View>
        <View style={styles.legendItem}>
          <View style={{ width: 9, height: 9, borderRadius: 4.5, backgroundColor: Colors.warnSoft, borderWidth: 1, borderColor: Colors.warnLine }} />
          <AppText variant="footnote" color={Colors.ink2}>Nghỉ phép</AppText>
        </View>
        <View style={styles.legendItem}>
          <View style={{ width: 9, height: 9, borderRadius: 4.5, backgroundColor: Colors.primary }} />
          <AppText variant="footnote" color={Colors.ink2}>Hôm nay</AppText>
        </View>
      </View>

      <Card
        onPress={() => navigation.navigate('DayDetail14', { dateKey: selectedDay })}
        style={{ gap: 10 }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <AppText variant="headline">{selectedLog?.dayLabel || `Ngày ${selectedDay.slice(8)}/11`}</AppText>
          <StatusBadge
            label={
              selectedLog?.status === 'leave'
                ? 'Nghỉ phép'
                : selectedLog
                ? 'Đã ghi ca chính'
                : 'Chưa ghi'
            }
            tone={selectedLog?.status === 'leave' ? 'warn' : selectedLog ? 'success' : 'neutral'}
          />
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>
            {selectedLog?.shiftType || 'Ca ngày'}
          </AppText>
          <AppText variant="headline" style={{ fontSize: 15 }}>
            {selectedLog ? `${selectedLog.startTime} – ${selectedLog.endTime}` : '07:30 – 16:30'}
          </AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Tăng ca</AppText>
          <AppText variant="headline" style={{ fontSize: 15 }} color={selectedLog?.otHours ? Colors.primary : Colors.ink2}>
            {selectedLog?.otHours ? `+${selectedLog.otHours} giờ (${selectedLog.otRate}%)` : 'Chưa ghi'}
          </AppText>
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 14 · Chi tiết ngày công
export const DayDetail14: React.FC<NativeStackScreenProps<RootStackParamList, 'DayDetail14'>> = ({
  navigation,
  route,
}) => {
  const dateKey = route.params?.dateKey || '2026-11-21';
  const { workLogs, deleteWorkLog, hourlyRate, profile, showToast } = useAppState();
  const log = workLogs[dateKey];
  const [confirmDelete, setConfirmDelete] = useState(false);

  const regularPay = Math.round((log?.regularHours || 8) * hourlyRate);
  const otPay = Math.round((log?.otHours || 3) * hourlyRate * ((log?.otRate || 150) / 100));

  return (
    <ScreenContainer
      header={
        <ScreenHeader
          title={log?.dayLabel || 'Thứ Bảy, 21/11'}
          onBack={() => navigation.goBack()}
          rightElement={
            <TouchableOpacity
              onPress={() => navigation.navigate('LogHours11', { dateKey })}
              style={styles.iconCircle}
            >
              <MoreHorizontal size={18} color={Colors.ink} />
            </TouchableOpacity>
          }
        />
      }
      footer={
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <AppButton
            label="Sửa giờ"
            variant="secondary"
            icon={<Edit3 size={16} color={Colors.ink} />}
            onPress={() => navigation.navigate('LogHours11', { dateKey })}
            style={{ flex: 1 }}
          />
          <AppButton
            label="Xoá ngày"
            variant="danger"
            onPress={() => setConfirmDelete(true)}
            style={{ flex: 1 }}
          />
        </View>
      }
    >
      <Card style={{ gap: 16 }}>
        {[
          { time: log?.startTime || '07:30', title: 'Vào ca', sub: `${log?.shiftType || 'Ca ngày'} · ${profile.team}`, dot: Colors.primary },
          { time: '11:30', title: 'Nghỉ giữa ca', sub: `${log?.breakMinutes || 60} phút, không tính lương`, dot: Colors.line },
          { time: '16:30', title: 'Hết giờ làm chính', sub: `${log?.regularHours || 8} giờ × ${formatVND(hourlyRate)}`, dot: Colors.primary },
          { time: log?.otHours ? log.endTime : '19:30', title: 'Ra về', sub: `Tăng ca ${log?.otHours || 3} giờ × ${log?.otRate || 150}%`, dot: Colors.warn },
        ].map((item, idx) => (
          <View key={idx} style={{ flexDirection: 'row', gap: 14 }}>
            <AppText variant="subhead" color={Colors.ink2} style={{ width: 46 }}>
              {item.time}
            </AppText>
            <View style={{ alignItems: 'center' }}>
              <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: item.dot, marginTop: 5 }} />
              {idx < 3 && <View style={{ width: 1.5, flex: 1, backgroundColor: Colors.line, marginTop: 4 }} />}
            </View>
            <View style={{ flex: 1, paddingBottom: idx < 3 ? 8 : 0 }}>
              <AppText variant="headline" style={{ fontSize: 16 }}>{item.title}</AppText>
              <AppText variant="footnote" color={Colors.ink3}>{item.sub}</AppText>
            </View>
          </View>
        ))}
      </Card>

      <Card style={{ gap: 10 }}>
        <View style={styles.kvRow}>
          <AppText variant="body" color={Colors.ink2}>Lương giờ chính</AppText>
          <AppText variant="headline">{formatVND(regularPay)}</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="body" color={Colors.ink2}>Tiền tăng ca</AppText>
          <AppText variant="headline">{formatVND(otPay)}</AppText>
        </View>
        <View style={styles.divider} />
        <View style={styles.kvRow}>
          <AppText variant="headline">Ước tính trong ngày</AppText>
          <AppText variant="title3">{formatVND(regularPay + otPay)}</AppText>
        </View>
      </Card>

      <Card style={{ gap: 12 }}>
        <View style={styles.kvRow}>
          <AppText variant="headline">Ảnh bảng chấm công</AppText>
          <AppText variant="footnote" color={Colors.ink3}>{log?.photoCount || 1} ảnh</AppText>
        </View>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('EvidenceDetail71', { evidenceId: 'e1' })}
            style={styles.photoThumb}
          >
            <Camera size={22} color={Colors.ink3} />
            <AppText variant="caption" color={Colors.ink3}>17:01</AppText>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => showToast('Đã mở thư viện ảnh để thêm bằng chứng')}
            style={styles.photoAdd}
          >
            <Plus size={22} color={Colors.ink3} />
          </TouchableOpacity>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <MessageSquare size={15} color={Colors.ink3} />
          <AppText variant="footnote" color={Colors.ink2}>
            {log?.note || 'Tăng ca theo lệnh tổ trưởng, đơn hàng gấp'}
          </AppText>
        </View>
      </Card>

      <ConfirmModal
        visible={confirmDelete}
        title="Xoá bản ghi ngày này?"
        message="Giờ công và ảnh chấm công của ngày này sẽ bị xoá khỏi máy."
        confirmLabel="Xoá ngày"
        danger
        onConfirm={() => {
          deleteWorkLog(dateKey);
          setConfirmDelete(false);
          showToast('Đã xoá ngày công');
          navigation.goBack();
        }}
        onCancel={() => setConfirmDelete(false)}
      />
    </ScreenContainer>
  );
};

// 15 · Thông báo
export const Notifications15: React.FC<NativeStackScreenProps<RootStackParamList, 'Notifications15'>> = ({
  navigation,
}) => {
  const { notifications, markAllNotificationsRead, showToast } = useAppState();
  const groups = ['HÔM NAY', 'HÔM QUA', 'TUẦN TRƯỚC'] as const;

  const toneColors = {
    warn: { bg: Colors.warnSoft, fg: Colors.warn, Icon: Clock },
    danger: { bg: Colors.dangerSoft, fg: Colors.danger, Icon: ShieldAlert },
    primary: { bg: Colors.primarySoft, fg: Colors.primary, Icon: CalendarIcon },
    success: { bg: Colors.successSoft, fg: Colors.success, Icon: Check },
  };

  return (
    <ScreenContainer
      header={
        <ScreenHeader
          title="Thông báo"
          onBack={() => navigation.goBack()}
          rightElement={
            <TouchableOpacity
              onPress={() => {
                markAllNotificationsRead();
                showToast('Đã đánh dấu tất cả thông báo là đã đọc');
                navigation.navigate('NotificationsRead37');
              }}
              style={styles.iconCircle}
            >
              <CheckCheck size={18} color={Colors.ink} />
            </TouchableOpacity>
          }
        />
      }
    >
      {groups.map((grp) => {
        const list = notifications.filter((n) => n.group === grp);
        if (!list.length) return null;
        return (
          <View key={grp} style={{ gap: 10 }}>
            <AppText variant="overline" color={Colors.ink3}>{grp}</AppText>
            {list.map((item) => {
              const cfg = toneColors[item.tone];
              return (
                <Card
                  key={item.id}
                  onPress={() => {
                    if (item.targetRoute === 'LogHours11') navigation.navigate('LogHours11');
                    else if (item.targetRoute === 'CompareResult24') navigation.navigate('CompareResult24');
                    else if (item.targetRoute === 'BhxhTab') navigation.navigate('MainTabs', { initialTab: 'BhxhTab' });
                    else if (item.targetRoute === 'ScanFrame18') navigation.navigate('ScanFrame18');
                    else navigation.navigate('PayslipMatched27');
                  }}
                  style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}
                >
                  <View style={[styles.squareIcon, { backgroundColor: cfg.bg }]}>
                    <cfg.Icon size={20} color={cfg.fg} />
                  </View>
                  <View style={{ flex: 1, gap: 4 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                      <AppText variant="headline" style={{ fontSize: 15, flex: 1 }}>
                        {item.title}
                      </AppText>
                      {item.unread && <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary, marginTop: 6 }} />}
                    </View>
                    <AppText variant="subhead" color={Colors.ink2}>{item.body}</AppText>
                    <AppText variant="footnote" color={Colors.ink3}>{item.time}</AppText>
                  </View>
                </Card>
              );
            })}
          </View>
        );
      })}
    </ScreenContainer>
  );
};

// 16 · Tài khoản & cài đặt (kết nối đầy đủ Section 13–16: 81–100)
export const AccountSettings16: React.FC<NativeStackScreenProps<RootStackParamList, 'AccountSettings16'>> = ({
  navigation,
}) => {
  const { profile, updateProfile, resetAllData, showToast } = useAppState();
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <ScreenContainer
      header={
        <ScreenHeader
          title="Tài khoản"
          onBack={() => navigation.goBack()}
          rightElement={
            <TouchableOpacity
              onPress={() => navigation.navigate('UtilitiesHub41')}
              style={styles.utilPill}
            >
              <AppText variant="caption" color={Colors.primary} style={{ fontFamily: Typography.headline.fontFamily }}>
                Tiện ích
              </AppText>
            </TouchableOpacity>
          }
        />
      }
    >
      <Card onPress={() => navigation.navigate('Profile81')} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: Colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
          <AppText variant="headline" color={Colors.primary}>{profile.initials}</AppText>
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">{profile.fullName}</AppText>
          <AppText variant="footnote" color={Colors.ink3}>
            {profile.team} · {profile.company}
          </AppText>
        </View>
        <ChevronRight size={18} color={Colors.ink3} />
      </Card>

      <AppText variant="overline" color={Colors.ink3}>CÁ NHÂN HÓA & LƯƠNG</AppText>
      <Card style={{ paddingVertical: 6 }}>
        <ListRow
          icon={<Receipt size={18} color={Colors.ink2} />}
          title="Thông tin công việc & kỳ lương"
          rightText={formatVND(profile.baseSalary)}
          onPress={() => navigation.navigate('JobInfo83')}
        />
        <View style={styles.divider} />
        <ListRow
          icon={<Clock size={18} color={Colors.ink2} />}
          title="Ca làm mặc định"
          rightText={`${profile.shiftStart} – ${profile.shiftEnd}`}
          onPress={() => navigation.navigate('SetupShift07')}
        />
        <View style={styles.divider} />
        <ListRow
          icon={<Scale size={18} color={Colors.ink2} />}
          title="Hệ số tăng ca"
          rightText="Theo luật"
          onPress={() => navigation.navigate('SetupOtRates08')}
        />
      </Card>

      <AppText variant="overline" color={Colors.ink3}>NHẮC NHỞ & TRA CỨU</AppText>
      <Card style={{ paddingVertical: 6 }}>
        <ListRow
          icon={<Bell size={18} color={Colors.ink2} />}
          title="Cài đặt nhắc nhở thông minh"
          subtitle="Vào ca · Tan ca · Nhận lương · BHXH"
          onPress={() => navigation.navigate('ReminderSettings86')}
        />
        <View style={styles.divider} />
        <ListRow
          icon={<Search size={18} color={Colors.ink2} />}
          title="Tra cứu cá nhân"
          subtitle="Tìm nhanh công, lương & hồ sơ"
          onPress={() => navigation.navigate('PersonalSearch91')}
        />
        <View style={styles.divider} />
        <ListRow
          icon={<Sun size={18} color={Colors.ink2} />}
          title="Chế độ chữ lớn (+18%)"
          subtitle="Dễ đọc hơn ngoài trời & dưới đèn xưởng"
          showChevron={false}
          rightElement={
            <BrandSwitch
              value={profile.largeTextMode}
              onValueChange={(v) => updateProfile({ largeTextMode: v })}
            />
          }
        />
      </Card>

      <AppText variant="overline" color={Colors.ink3}>SAO LƯU & DỮ LIỆU</AppText>
      <Card style={{ paddingVertical: 6 }}>
        <ListRow
          icon={<Database size={18} color={Colors.ink2} />}
          title="Sao lưu & khôi phục ngoại tuyến"
          onPress={() => navigation.navigate('BackupData96')}
        />
        <View style={styles.divider} />
        <ListRow
          icon={<Lock size={18} color={Colors.ink2} />}
          title="Sao lưu mã hoá"
          showChevron={false}
          rightElement={
            <BrandSwitch
              value={profile.encryptedBackup}
              onValueChange={(v) => {
                updateProfile({ encryptedBackup: v });
                showToast(v ? 'Đã bật sao lưu mã hoá cục bộ' : 'Đã tắt sao lưu mã hoá');
              }}
            />
          }
        />
        <View style={styles.divider} />
        <ListRow
          icon={<Upload size={18} color={Colors.ink2} />}
          title="Xuất toàn bộ dữ liệu"
          onPress={() => navigation.navigate('ExportComplete80')}
        />
        <View style={styles.divider} />
        <ListRow
          icon={<Trash2 size={18} color={Colors.danger} />}
          iconBg={Colors.dangerSoft}
          title="Xoá dữ liệu trên máy"
          danger
          onPress={() => setConfirmClear(true)}
        />
      </Card>

      <AppText variant="footnote" color={Colors.ink3} align="center">
        FairWork 1.1.0 · 100 màn hình hoàn chỉnh
      </AppText>

      <ConfirmModal
        visible={confirmClear}
        title="Xoá toàn bộ dữ liệu trên máy?"
        message="Thao tác này sẽ đặt lại dữ liệu về trạng thái ban đầu trên thiết bị."
        confirmLabel="Xoá dữ liệu"
        danger
        onConfirm={() => {
          resetAllData();
          setConfirmClear(false);
        }}
        onCancel={() => setConfirmClear(false)}
      />
    </ScreenContainer>
  );
};

// 36 · Lịch ngày công · Tháng 10
export const CalendarOct36: React.FC<NativeStackScreenProps<RootStackParamList, 'CalendarOct36'>> = ({
  navigation,
}) => {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  return (
    <ScreenContainer
      header={<ScreenHeader title="Lịch tháng 10, 2026" onBack={() => navigation.goBack()} />}
    >
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Card style={styles.statBigCard}>
          <AppText variant="title1" style={{ fontSize: 24 }}>26</AppText>
          <AppText variant="footnote" color={Colors.ink3}>ngày công</AppText>
        </Card>
        <Card style={styles.statBigCard}>
          <AppText variant="title1" color={Colors.warn} style={{ fontSize: 24 }}>38h</AppText>
          <AppText variant="footnote" color={Colors.ink3}>tự ghi tăng ca</AppText>
        </Card>
        <Card style={styles.statBigCard}>
          <AppText variant="title1" style={{ fontSize: 24 }}>34h</AppText>
          <AppText variant="footnote" color={Colors.ink3}>phiếu ghi</AppText>
        </Card>
      </View>

      <Card style={{ paddingHorizontal: 10, paddingVertical: 14 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {days.map((d) => {
            const isSundayDiscrepancy = d === 4 || d === 18;
            const isWeekdayMissing = d === 7 || d === 14;
            return (
              <TouchableOpacity
                key={d}
                onPress={() =>
                  isSundayDiscrepancy
                    ? navigation.navigate('SundayOtDetail26')
                    : navigation.navigate('WeekdayOtDetail25')
                }
                style={styles.calCell}
              >
                <View
                  style={[
                    styles.calDayCircle,
                    isSundayDiscrepancy && { backgroundColor: Colors.warnSoft },
                    isWeekdayMissing && { backgroundColor: Colors.primarySoft },
                  ]}
                >
                  <AppText variant="subhead" color={isSundayDiscrepancy ? Colors.warn : Colors.ink}>
                    {d}
                  </AppText>
                </View>
                <AppText variant="caption" color={isSundayDiscrepancy ? Colors.warn : Colors.primary} style={{ fontSize: 10 }}>
                  {isSundayDiscrepancy ? 'CN +4h' : isWeekdayMissing ? '+2h*' : d % 2 === 0 ? '8h' : '+2h'}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </View>
      </Card>

      <Card tone="warn" onPress={() => navigation.navigate('CompareResult24')}>
        <AppText variant="headline" color={Colors.warn}>
          Tháng 10 lệch 4 giờ ngày thường & hệ số Chủ nhật
        </AppText>
        <AppText variant="subhead" color={Colors.ink2} style={{ marginTop: 4 }}>
          Chạm để mở lại kết quả đối chiếu thiếu 269.231đ.
        </AppText>
      </Card>
    </ScreenContainer>
  );
};

// 37 · Thông báo · Đã đọc hết
export const NotificationsRead37: React.FC<NativeStackScreenProps<RootStackParamList, 'NotificationsRead37'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Thông báo" onBack={() => navigation.goBack()} />}
      footer={<AppButton label="Quay lại Trang chủ" onPress={() => navigation.navigate('MainTabs', { initialTab: 'HomeTab' })} />}
    >
      <Card style={{ alignItems: 'center', paddingVertical: 40, gap: 12 }}>
        <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: Colors.successSoft, alignItems: 'center', justifyContent: 'center' }}>
          <CheckCheck size={28} color={Colors.success} />
        </View>
        <AppText variant="title2">Bạn đã đọc hết thông báo</AppText>
        <AppText variant="subhead" color={Colors.ink2} align="center">
          Không còn nhắc nhở chưa xem. FairWork sẽ báo ngay khi đến giờ tan ca hoặc có cập nhật từ VssID.
        </AppText>
      </Card>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  lockNotification: {
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  homeTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 4,
  },
  utilPill: {
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radius.pill,
  },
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
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  redDot: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.danger,
  },
  stateBar: {
    flexDirection: 'row',
    backgroundColor: Colors.surface2,
    borderRadius: 12,
    padding: 3,
    gap: 2,
  },
  statePill: {
    flex: 1,
    paddingVertical: 7,
    paddingHorizontal: 4,
    borderRadius: 9,
    alignItems: 'center',
  },
  statePillActive: {
    backgroundColor: Colors.surface,
  },
  salaryHeroCard: {
    borderRadius: Radius.xl,
    padding: 20,
  },
  onDarkBadge: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  heroProgressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.22)',
    marginTop: 14,
    overflow: 'hidden',
  },
  heroProgressFill: {
    height: '100%',
    backgroundColor: Colors.onDark,
    borderRadius: 3,
  },
  squareIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLogBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radius.pill,
  },
  actionCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.line,
  },
  statBigCard: {
    flex: 1,
    paddingVertical: 18,
    paddingHorizontal: 12,
    minHeight: 98,
    justifyContent: 'space-between',
  },
  segmentWrap: {
    flexDirection: 'row',
    backgroundColor: Colors.surface2,
    borderRadius: 14,
    padding: 4,
  },
  segmentBtn: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentBtnActive: {
    backgroundColor: Colors.surface,
  },
  kvRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepperBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface2,
    borderRadius: 12,
    padding: 4,
  },
  stepperBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dashedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.line,
    borderRadius: Radius.lg,
    padding: 14,
  },
  rowMiniIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: Colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noteInput: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    height: 48,
    fontFamily: Typography.subhead.fontFamily,
    fontSize: 14,
    color: Colors.ink,
  },
  calCell: {
    width: `${100 / 7}%`,
    alignItems: 'center',
    paddingVertical: 5,
    gap: 2,
  },
  calDayCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  photoThumb: {
    width: 84,
    height: 84,
    borderRadius: 14,
    backgroundColor: Colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  photoAdd: {
    width: 84,
    height: 84,
    borderRadius: 14,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
