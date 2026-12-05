import React, { useEffect, useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Lock,
  Building2,
  EyeOff,
  X,
  Camera,
  ChevronRight,
  ChevronDown,
  Sun,
  Calendar,
  Sparkles,
  Moon,
  Bell,
  Info,
  ShieldCheck,
  Check,
  Smartphone,
} from 'lucide-react-native';
import { RootStackParamList } from '../types/navigation';
import { Colors, Radius, Spacing, Typography } from '../theme/tokens';
import { FairTimeLogo } from '../components/FairTimeLogo';
import {
  AppButton,
  AppText,
  BrandSwitch,
  Card,
  InfoBanner,
  PickerSheetModal,
  ScreenContainer,
  ScreenHeader,
  StatusBadge,
  StepProgressBar,
} from '../components/Primitives';
import { useAppState } from '../context/AppStateContext';
import { formatVND } from '../data/mockData';

// 01 · Splash
export const Splash01: React.FC<NativeStackScreenProps<RootStackParamList, 'Splash01'>> = ({
  navigation,
}) => {
  useEffect(() => {
    const t = setTimeout(() => {
      navigation.replace('Welcome02');
    }, 1500);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={() => navigation.replace('Welcome02')}
      style={styles.splashRoot}
    >
      <FairTimeLogo size={96} variant="white" />
      <View style={{ alignItems: 'center', gap: 6, marginTop: 20 }}>
        <AppText variant="title1" color={Colors.onDark}>
          FairTime
        </AppText>
        <AppText variant="subhead" color="rgba(255,255,255,0.78)">
          Đúng giờ công · Đủ tiền lương
        </AppText>
      </View>
    </TouchableOpacity>
  );
};

// 02 · Chào mừng
export const Welcome02: React.FC<NativeStackScreenProps<RootStackParamList, 'Welcome02'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      scroll={true}
      footer={
        <View style={{ gap: 10 }}>
          <AppButton
            label="Bắt đầu thiết lập"
            onPress={() => navigation.navigate('PhoneLogin03')}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <Lock size={14} color={Colors.ink3} />
            <AppText variant="footnote" color={Colors.ink3}>
              Dữ liệu chỉ lưu trên điện thoại của bạn
            </AppText>
          </View>
          <AppButton
            label="Vào thẳng Trang chủ (Demo)"
            variant="text"
            compact
            onPress={() => navigation.replace('MainTabs', { initialTab: 'HomeTab' })}
          />
        </View>
      }
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 8 }}>
        <FairTimeLogo size={36} variant="brand" />
        <AppText variant="headline">FairTime</AppText>
      </View>

      {/* Hero preview card matching Figma 02 · Chào mừng */}
      <View style={styles.heroCanvas}>
        <View style={[styles.heroCard, { transform: [{ rotate: '-2.5deg' }] }]}>
          <AppText variant="footnote" color={Colors.ink3}>
            Phiếu lương tháng 10
          </AppText>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
            <AppText variant="headline">Tăng ca Chủ nhật</AppText>
            <StatusBadge label="Tính thiếu" tone="warn" />
          </View>
          <AppText variant="title2" style={{ marginTop: 10 }}>
            <AppText variant="title2" color={Colors.ink3}>150% → </AppText>
            200%
          </AppText>
          <AppText variant="subhead" color={Colors.warn} style={{ marginTop: 6, fontFamily: Typography.headline.fontFamily }}>
            Cần bổ sung 107.692đ
          </AppText>
        </View>

        <View style={styles.floatingPill}>
          <Check size={14} color={Colors.onDark} strokeWidth={2.5} />
          <AppText variant="caption" color={Colors.onDark}>
            Đã đối chiếu 23 khoản
          </AppText>
        </View>

        <View style={[styles.heroCardSmall, { transform: [{ rotate: '2deg' }] }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: Colors.successSoft, alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheck size={20} color={Colors.success} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="footnote" color={Colors.ink2}>
                BHXH đã ghi nhận
              </AppText>
              <AppText variant="title3">40 / 44 tháng</AppText>
            </View>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '90%' }]} />
          </View>
        </View>
      </View>

      <View style={{ gap: 10 }}>
        <AppText variant="title1" style={{ fontSize: 32, lineHeight: 38 }}>
          Lương của bạn đã đủ chưa?
        </AppText>
        <AppText variant="callout" color={Colors.ink2}>
          Ghi giờ làm mỗi ngày, chụp phiếu lương mỗi tháng. FairTime chỉ ra khoản nào có thể bị thiếu và cách đề nghị công ty trả bù.
        </AppText>
      </View>
    </ScreenContainer>
  );
};

// 03 · Đăng nhập · Số điện thoại
export const PhoneLogin03: React.FC<NativeStackScreenProps<RootStackParamList, 'PhoneLogin03'>> = ({
  navigation,
}) => {
  const { profile, updateProfile } = useAppState();
  const [phone, setPhone] = useState(profile.phone);

  return (
    <ScreenContainer
      header={<ScreenHeader onBack={() => navigation.goBack()} title="Đăng nhập" />}
      footer={
        <View style={{ gap: 10 }}>
          <AppButton
            label="Nhận mã OTP"
            onPress={() => {
              updateProfile({ phone });
              navigation.navigate('OtpVerify04', { phone });
            }}
          />
          <AppButton
            label="Bỏ qua bước này"
            variant="text"
            onPress={() => navigation.navigate('PrivacyIntro05')}
          />
        </View>
      }
    >
      <View style={{ gap: 8, marginTop: 8 }}>
        <View style={styles.iconSquareSoft}>
          <Smartphone size={26} color={Colors.primary} />
        </View>
        <AppText variant="title1" style={{ marginTop: 8 }}>
          Số điện thoại của bạn
        </AppText>
        <AppText variant="callout" color={Colors.ink2}>
          Dùng để khôi phục dữ liệu khi đổi điện thoại. Không gửi tin nhắn quảng cáo.
        </AppText>
      </View>

      <View style={{ gap: 8 }}>
        <AppText variant="subhead" color={Colors.ink2}>
          Số điện thoại
        </AppText>
        <View style={styles.inputWrapFocused}>
          <AppText variant="headline" color={Colors.ink2} style={{ marginRight: 10 }}>
            +84
          </AppText>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholder="0912 345 678"
            placeholderTextColor={Colors.ink3}
            style={styles.textInput}
          />
        </View>
      </View>

      <InfoBanner text="Nếu dùng hoàn toàn ngoại tuyến, bạn có thể bấm “Bỏ qua bước này” và lưu trực tiếp trên máy." />
    </ScreenContainer>
  );
};

// 04 · Đăng nhập · Mã OTP
export const OtpVerify04: React.FC<NativeStackScreenProps<RootStackParamList, 'OtpVerify04'>> = ({
  navigation,
  route,
}) => {
  const phone = route.params?.phone || '0912 345 678';
  const [otp, setOtp] = useState('482910');

  return (
    <ScreenContainer
      header={<ScreenHeader onBack={() => navigation.goBack()} title="Nhập mã xác thực" />}
      footer={
        <AppButton
          label="Xác nhận"
          onPress={() => navigation.navigate('PrivacyIntro05')}
        />
      }
    >
      <View style={{ gap: 8, marginTop: 8 }}>
        <AppText variant="title1">Nhập mã 6 số</AppText>
        <AppText variant="callout" color={Colors.ink2}>
          Mã xác thực vừa được gửi qua tin nhắn đến số <AppText variant="headline">{phone}</AppText>.
        </AppText>
      </View>

      <View style={styles.otpRow}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <View
            key={i}
            style={[
              styles.otpCell,
              otp[i] ? { borderColor: Colors.primary, backgroundColor: Colors.surface } : undefined,
            ]}
          >
            <AppText variant="title2">{otp[i] || ''}</AppText>
          </View>
        ))}
      </View>

      <TextInput
        value={otp}
        onChangeText={(t) => setOtp(t.replace(/\D/g, '').slice(0, 6))}
        keyboardType="number-pad"
        style={[styles.inputBox, { textAlign: 'center', letterSpacing: 6 }]}
        placeholder="Nhập 6 số OTP"
      />

      <AppText variant="subhead" color={Colors.primary} align="center">
        Gửi lại mã sau 42 giây
      </AppText>
    </ScreenContainer>
  );
};

// 05 · Quyền riêng tư
export const PrivacyIntro05: React.FC<NativeStackScreenProps<RootStackParamList, 'PrivacyIntro05'>> = ({
  navigation,
}) => {
  const items = [
    {
      Icon: Building2,
      title: 'Công ty không xem được',
      desc: 'Giờ công, phiếu lương và đề nghị bạn soạn không được gửi đi đâu nếu bạn không bấm chia sẻ.',
    },
    {
      Icon: EyeOff,
      title: 'Không hỏi mật khẩu',
      desc: 'Không cần mật khẩu ngân hàng hay tài khoản VssID. Bạn chỉ nhập những gì muốn đối chiếu.',
    },
    {
      Icon: X,
      title: 'Xoá sạch trong một chạm',
      desc: 'Vào Cài đặt, chọn Xoá dữ liệu. Không lưu bản sao nào trên máy chủ.',
    },
  ];

  return (
    <ScreenContainer
      header={<ScreenHeader onBack={() => navigation.goBack()} />}
      footer={
        <View style={{ gap: 8 }}>
          <AppButton
            label="Tôi hiểu, tiếp tục"
            onPress={() => navigation.navigate('SetupSalary06')}
          />
          <AppButton
            label="Đọc chính sách đầy đủ"
            variant="text"
            onPress={() => navigation.navigate('PrivacyPolicy40')}
          />
        </View>
      }
    >
      <View style={styles.iconSquareSoft}>
        <Lock size={28} color={Colors.primary} />
      </View>

      <AppText variant="title1">Dữ liệu của bạn chỉ nằm trên máy bạn</AppText>

      <View style={{ gap: 18, marginTop: 6 }}>
        {items.map((item) => (
          <View key={item.title} style={{ flexDirection: 'row', gap: 14, alignItems: 'flex-start' }}>
            <View style={styles.rowMiniIcon}>
              <item.Icon size={20} color={Colors.primary} />
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <AppText variant="headline">{item.title}</AppText>
              <AppText variant="subhead" color={Colors.ink2}>
                {item.desc}
              </AppText>
            </View>
          </View>
        ))}
      </View>
    </ScreenContainer>
  );
};

// 06 · Thiết lập · Lương
export const SetupSalary06: React.FC<NativeStackScreenProps<RootStackParamList, 'SetupSalary06'>> = ({
  navigation,
}) => {
  const { profile, updateProfile, hourlyRate, showToast } = useAppState();
  const [company, setCompany] = useState(profile.company);
  const [salaryStr, setSalaryStr] = useState(String(profile.baseSalary));
  const [daysModal, setDaysModal] = useState(false);
  const [hoursModal, setHoursModal] = useState(false);

  const numericSalary = Number(salaryStr.replace(/\D/g, '')) || 5600000;

  return (
    <ScreenContainer
      header={
        <ScreenHeader
          onBack={() => navigation.goBack()}
          rightElement={<AppText variant="footnote" color={Colors.ink3}>1/3</AppText>}
        />
      }
      footer={
        <AppButton
          label="Tiếp tục"
          onPress={() => {
            updateProfile({ company, baseSalary: numericSalary });
            navigation.navigate('SetupShift07');
          }}
        />
      }
    >
      <StepProgressBar step={1} />
      <View style={{ gap: 6 }}>
        <AppText variant="title1">Lương trong hợp đồng của bạn</AppText>
        <AppText variant="callout" color={Colors.ink2}>
          Xem trong hợp đồng lao động hoặc phiếu lương gần nhất. Bạn có thể sửa lại bất cứ lúc nào.
        </AppText>
      </View>

      <Card
        tone="soft"
        onPress={() => {
          updateProfile({ company: 'Cty TNHH May Thành Phát', baseSalary: 5600000 });
          setCompany('Cty TNHH May Thành Phát');
          setSalaryStr('5600000');
          showToast('Đã điền nhanh từ mẫu hợp đồng lao động');
        }}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}
      >
        <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center' }}>
          <Camera size={20} color={Colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="headline" color={Colors.primary} style={{ fontSize: 15 }}>
            Chụp hợp đồng để tự điền
          </AppText>
          <AppText variant="footnote" color={Colors.ink2}>
            Nhanh hơn, ít nhập sai hơn
          </AppText>
        </View>
        <ChevronRight size={18} color={Colors.primary} />
      </Card>

      <View style={{ gap: 6 }}>
        <AppText variant="subhead" color={Colors.ink2}>Công ty</AppText>
        <TextInput
          value={company}
          onChangeText={setCompany}
          style={styles.inputBox}
          placeholder="Tên công ty"
        />
      </View>

      <View style={{ gap: 6 }}>
        <AppText variant="subhead" color={Colors.ink2}>Lương cơ bản mỗi tháng</AppText>
        <View style={styles.inputWrapFocused}>
          <TextInput
            value={numericSalary.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}
            onChangeText={(t) => {
              const raw = t.replace(/\D/g, '');
              setSalaryStr(raw);
              if (Number(raw) > 0) updateProfile({ baseSalary: Number(raw) });
            }}
            keyboardType="number-pad"
            style={[styles.textInput, { fontFamily: Typography.headline.fontFamily, fontSize: 18 }]}
          />
          <AppText variant="body" color={Colors.ink3}>đ</AppText>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View style={{ flex: 1, gap: 6 }}>
          <AppText variant="subhead" color={Colors.ink2}>Ngày công chuẩn</AppText>
          <TouchableOpacity style={styles.selectBox} onPress={() => setDaysModal(true)}>
            <AppText variant="headline" style={{ fontSize: 15 }}>{profile.standardDays} ngày</AppText>
            <ChevronDown size={18} color={Colors.ink2} />
          </TouchableOpacity>
        </View>
        <View style={{ flex: 1, gap: 6 }}>
          <AppText variant="subhead" color={Colors.ink2}>Giờ làm / ngày</AppText>
          <TouchableOpacity style={styles.selectBox} onPress={() => setHoursModal(true)}>
            <AppText variant="headline" style={{ fontSize: 15 }}>{profile.hoursPerDay} giờ</AppText>
            <ChevronDown size={18} color={Colors.ink2} />
          </TouchableOpacity>
        </View>
      </View>

      <Card tone="sunken">
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <AppText variant="subhead" color={Colors.ink2}>Lương 1 giờ của bạn</AppText>
          <AppText variant="title3">{formatVND(hourlyRate)}</AppText>
        </View>
        <AppText variant="footnote" color={Colors.ink3} style={{ marginTop: 6 }}>
          = {formatVND(numericSalary)} ÷ {profile.standardDays} ngày ÷ {profile.hoursPerDay} giờ. Con số này là cơ sở để tính mọi khoản tăng ca.
        </AppText>
      </Card>

      <PickerSheetModal
        visible={daysModal}
        title="Chọn số ngày công chuẩn"
        selectedValue={String(profile.standardDays)}
        options={[
          { label: '24 ngày / tháng', value: '24' },
          { label: '26 ngày / tháng (phổ biến)', value: '26' },
          { label: '27 ngày / tháng', value: '27' },
          { label: '28 ngày / tháng', value: '28' },
        ]}
        onSelect={(v) => updateProfile({ standardDays: Number(v) })}
        onClose={() => setDaysModal(false)}
      />

      <PickerSheetModal
        visible={hoursModal}
        title="Chọn giờ làm mỗi ngày"
        selectedValue={String(profile.hoursPerDay)}
        options={[
          { label: '8 giờ / ngày (theo luật)', value: '8' },
          { label: '7 giờ / ngày (nghề độc hại)', value: '7' },
          { label: '6 giờ / ngày', value: '6' },
        ]}
        onSelect={(v) => updateProfile({ hoursPerDay: Number(v) })}
        onClose={() => setHoursModal(false)}
      />
    </ScreenContainer>
  );
};

// 07 · Thiết lập · Ca làm
export const SetupShift07: React.FC<NativeStackScreenProps<RootStackParamList, 'SetupShift07'>> = ({
  navigation,
}) => {
  const { profile, updateProfile } = useAppState();
  const [breakModal, setBreakModal] = useState(false);
  const allDays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

  const toggleDay = (d: string) => {
    const exists = profile.workDays.includes(d);
    const next = exists ? profile.workDays.filter((x) => x !== d) : [...profile.workDays, d];
    updateProfile({ workDays: next });
  };

  return (
    <ScreenContainer
      header={
        <ScreenHeader
          onBack={() => navigation.goBack()}
          rightElement={<AppText variant="footnote" color={Colors.ink3}>2/3</AppText>}
        />
      }
      footer={<AppButton label="Tiếp tục" onPress={() => navigation.navigate('SetupOtRates08')} />}
    >
      <StepProgressBar step={2} />
      <View style={{ gap: 6 }}>
        <AppText variant="title1">Ca làm thường ngày</AppText>
        <AppText variant="callout" color={Colors.ink2}>
          Dùng làm mặc định mỗi khi ghi giờ. Hôm nào khác thì bạn sửa riêng hôm đó.
        </AppText>
      </View>

      <View style={{ gap: 8 }}>
        <AppText variant="subhead" color={Colors.ink2}>Loại ca</AppText>
        <View style={styles.segmentWrap}>
          {(['Ca ngày', 'Ca đêm', 'Xoay ca'] as const).map((tab) => {
            const active = profile.shiftType === tab;
            return (
              <TouchableOpacity
                key={tab}
                onPress={() =>
                  updateProfile({
                    shiftType: tab,
                    shiftStart: tab === 'Ca đêm' ? '22:00' : '07:30',
                    shiftEnd: tab === 'Ca đêm' ? '06:00' : '16:30',
                  })
                }
                style={[styles.segmentBtn, active && styles.segmentBtnActive]}
              >
                <AppText variant="headline" color={active ? Colors.ink : Colors.ink2} style={{ fontSize: 14 }}>
                  {tab}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View style={{ gap: 8 }}>
        <AppText variant="subhead" color={Colors.ink2}>Giờ làm</AppText>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Card style={{ flex: 1, padding: 14 }}>
            <AppText variant="footnote" color={Colors.ink3}>Vào ca</AppText>
            <AppText variant="title2" style={{ marginTop: 2 }}>{profile.shiftStart}</AppText>
          </Card>
          <AppText variant="title3" color={Colors.ink3}>→</AppText>
          <Card style={{ flex: 1, padding: 14 }}>
            <AppText variant="footnote" color={Colors.ink3}>Ra ca</AppText>
            <AppText variant="title2" style={{ marginTop: 2 }}>{profile.shiftEnd}</AppText>
          </Card>
        </View>
      </View>

      <Card onPress={() => setBreakModal(true)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: Colors.surface2, alignItems: 'center', justifyContent: 'center' }}>
          <Info size={18} color={Colors.ink2} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="headline" style={{ fontSize: 15 }}>Nghỉ giữa ca</AppText>
          <AppText variant="footnote" color={Colors.ink3}>{profile.breakLabel}</AppText>
        </View>
        <AppText variant="subhead" color={Colors.ink2}>{profile.breakMinutes} phút</AppText>
        <ChevronRight size={18} color={Colors.ink3} />
      </Card>

      <View style={{ gap: 8 }}>
        <AppText variant="subhead" color={Colors.ink2}>Ngày đi làm trong tuần</AppText>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {allDays.map((d) => {
            const active = profile.workDays.includes(d);
            return (
              <TouchableOpacity
                key={d}
                onPress={() => toggleDay(d)}
                style={[
                  styles.dayPill,
                  { backgroundColor: active ? Colors.primary : Colors.surface, borderColor: active ? Colors.primary : Colors.line },
                ]}
              >
                <AppText variant="headline" color={active ? Colors.onDark : Colors.ink} style={{ fontSize: 13 }}>
                  {d}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <InfoBanner
        text={`${profile.hoursPerDay} giờ mỗi ngày, ${profile.workDays.length * profile.hoursPerDay} giờ mỗi tuần. Giờ làm vượt mức này được tính là tăng ca.`}
      />

      <PickerSheetModal
        visible={breakModal}
        title="Chọn thời gian nghỉ giữa ca"
        selectedValue={String(profile.breakMinutes)}
        options={[
          { label: '30 phút', subtitle: 'Nghỉ ngắn ca đêm', value: '30' },
          { label: '45 phút', subtitle: 'Theo quy định ca liên tục', value: '45' },
          { label: '60 phút', subtitle: '11:30 – 12:30 · không tính lương', value: '60' },
        ]}
        onSelect={(v) => updateProfile({ breakMinutes: Number(v) })}
        onClose={() => setBreakModal(false)}
      />
    </ScreenContainer>
  );
};

// 08 · Thiết lập · Hệ số tăng ca
export const SetupOtRates08: React.FC<NativeStackScreenProps<RootStackParamList, 'SetupOtRates08'>> = ({
  navigation,
}) => {
  const { profile, updateProfile, hourlyRate, showToast } = useAppState();
  const [rateModal, setRateModal] = useState(false);

  const weekdayPay = Math.round(hourlyRate * (profile.otWeekdayRate / 100));
  const sundayPay = Math.round(hourlyRate * (profile.otSundayRate / 100));
  const holidayPay = Math.round(hourlyRate * (profile.otHolidayRate / 100));
  const nightBonus = Math.round(hourlyRate * (profile.nightBonusRate / 100));

  return (
    <ScreenContainer
      header={
        <ScreenHeader
          onBack={() => navigation.goBack()}
          rightElement={<AppText variant="footnote" color={Colors.ink3}>3/3</AppText>}
        />
      }
      footer={
        <AppButton
          label="Hoàn tất thiết lập"
          onPress={() => {
            showToast('Đã lưu thiết lập lương & ca làm');
            navigation.reset({
              index: 0,
              routes: [{ name: 'MainTabs', params: { initialTab: 'HomeTab' } }],
            });
          }}
        />
      }
    >
      <StepProgressBar step={3} />
      <View style={{ gap: 6 }}>
        <AppText variant="title1">Tiền tăng ca được tính thế nào?</AppText>
        <AppText variant="callout" color={Colors.ink2}>
          Mặc định theo mức tối thiểu tại Điều 98, Bộ luật Lao động 2019. Chỉ sửa nếu công ty trả cao hơn.
        </AppText>
      </View>

      <Card style={{ paddingVertical: 6 }}>
        <TouchableOpacity style={styles.rateRow} onPress={() => setRateModal(true)}>
          <View style={styles.rowMiniIcon}><Sun size={18} color={Colors.ink} /></View>
          <View style={{ flex: 1 }}>
            <AppText variant="headline" style={{ fontSize: 15 }}>Ngày thường</AppText>
            <AppText variant="footnote" color={Colors.ink3}>Sau giờ làm chính</AppText>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <AppText variant="headline">{profile.otWeekdayRate}%</AppText>
            <AppText variant="footnote" color={Colors.ink3}>{formatVND(weekdayPay)}/giờ</AppText>
          </View>
        </TouchableOpacity>
        <View style={styles.divider} />
        <View style={styles.rateRow}>
          <View style={styles.rowMiniIcon}><Calendar size={18} color={Colors.ink} /></View>
          <View style={{ flex: 1 }}>
            <AppText variant="headline" style={{ fontSize: 15 }}>Ngày nghỉ hằng tuần</AppText>
            <AppText variant="footnote" color={Colors.ink3}>Thường là Chủ nhật</AppText>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <AppText variant="headline">{profile.otSundayRate}%</AppText>
            <AppText variant="footnote" color={Colors.ink3}>{formatVND(sundayPay)}/giờ</AppText>
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.rateRow}>
          <View style={styles.rowMiniIcon}><Sparkles size={18} color={Colors.ink} /></View>
          <View style={{ flex: 1 }}>
            <AppText variant="headline" style={{ fontSize: 15 }}>Ngày lễ, Tết</AppText>
            <AppText variant="footnote" color={Colors.ink3}>Chưa gồm lương ngày lễ</AppText>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <AppText variant="headline">{profile.otHolidayRate}%</AppText>
            <AppText variant="footnote" color={Colors.ink3}>{formatVND(holidayPay)}/giờ</AppText>
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.rateRow}>
          <View style={styles.rowMiniIcon}><Moon size={18} color={Colors.ink} /></View>
          <View style={{ flex: 1 }}>
            <AppText variant="headline" style={{ fontSize: 15 }}>Làm ban đêm</AppText>
            <AppText variant="footnote" color={Colors.ink3}>Từ 22:00 đến 06:00</AppText>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <AppText variant="headline">+{profile.nightBonusRate}%</AppText>
            <AppText variant="footnote" color={Colors.ink3}>+{formatVND(nightBonus)}/giờ</AppText>
          </View>
        </View>
      </Card>

      <InfoBanner
        text={`Ví dụ: tăng ca 2 giờ tối thứ Tư = 2 × ${formatVND(weekdayPay)} = ${formatVND(weekdayPay * 2)}`}
      />

      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: Colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
          <Bell size={18} color={Colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="headline" style={{ fontSize: 15 }}>Nhắc ghi giờ mỗi ngày</AppText>
          <AppText variant="footnote" color={Colors.ink3}>Lúc {profile.remindLogTime}, sau khi tan ca</AppText>
        </View>
        <BrandSwitch
          value={profile.remindLogEnabled}
          onValueChange={(v) => updateProfile({ remindLogEnabled: v })}
        />
      </Card>

      <PickerSheetModal
        visible={rateModal}
        title="Hệ số tăng ca ngày thường"
        selectedValue={String(profile.otWeekdayRate)}
        options={[
          { label: '150% (Tối thiểu theo Điều 98)', value: '150' },
          { label: '160% (Mức công ty hỗ trợ thêm)', value: '160' },
          { label: '180%', value: '180' },
        ]}
        onSelect={(v) => updateProfile({ otWeekdayRate: Number(v) })}
        onClose={() => setRateModal(false)}
      />
    </ScreenContainer>
  );
};

// 40 · Chính sách quyền riêng tư
export const PrivacyPolicy40: React.FC<NativeStackScreenProps<RootStackParamList, 'PrivacyPolicy40'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Chính sách quyền riêng tư" onBack={() => navigation.goBack()} />}
      footer={<AppButton label="Đã hiểu" onPress={() => navigation.goBack()} />}
    >
      <AppText variant="title2">Cam kết bảo vệ dữ liệu người lao động</AppText>
      <Card style={{ gap: 12 }}>
        <AppText variant="headline">1. Lưu trữ cục bộ 100%</AppText>
        <AppText variant="subhead" color={Colors.ink2}>
          Toàn bộ lịch sử chấm công, hình ảnh phiếu lương, mức lương hợp đồng và đơn đề nghị chỉ được lưu trên bộ nhớ cục bộ thiết bị của bạn.
        </AppText>
        <AppText variant="headline" style={{ marginTop: 6 }}>2. Không chia sẻ tự động</AppText>
        <AppText variant="subhead" color={Colors.ink2}>
          Doanh nghiệp, tổ trưởng hoặc bất kỳ bên thứ ba nào không thể truy cập dữ liệu của bạn trừ khi bạn chủ động xuất file PDF hoặc gửi qua Zalo.
        </AppText>
        <AppText variant="headline" style={{ marginTop: 6 }}>3. Xử lý ảnh ngoại tuyến</AppText>
        <AppText variant="subhead" color={Colors.ink2}>
          Chức năng đọc phiếu lương và hợp đồng chạy trực tiếp trên máy, không tải ảnh lên máy chủ bên ngoài.
        </AppText>
      </Card>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  splashRoot: {
    flex: 1,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCanvas: {
    backgroundColor: Colors.surface2,
    borderRadius: Radius.xl,
    padding: 18,
    gap: 12,
    alignItems: 'center',
  },
  heroCard: {
    width: '92%',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: 16,
  },
  heroCardSmall: {
    width: '90%',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: 14,
  },
  floatingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radius.pill,
    alignSelf: 'flex-end',
  },
  progressTrack: {
    height: 6,
    backgroundColor: Colors.surface2,
    borderRadius: 3,
    marginTop: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.success,
    borderRadius: 3,
  },
  iconSquareSoft: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowMiniIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputWrapFocused: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: Radius.md,
    paddingHorizontal: 16,
    height: 54,
  },
  textInput: {
    flex: 1,
    fontFamily: Typography.body.fontFamily,
    fontSize: 16,
    color: Colors.ink,
  },
  inputBox: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    paddingHorizontal: 16,
    height: 54,
    fontFamily: Typography.body.fontFamily,
    fontSize: 16,
    color: Colors.ink,
  },
  selectBox: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  otpRow: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  otpCell: {
    flex: 1,
    height: 58,
    borderRadius: 14,
    backgroundColor: Colors.surface2,
    borderWidth: 1.5,
    borderColor: Colors.line,
    alignItems: 'center',
    justifyContent: 'center',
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
  dayPill: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.line,
  },
});
