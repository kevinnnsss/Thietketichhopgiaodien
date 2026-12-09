import React, { useEffect, useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Camera,
  ChevronRight,
  Calendar,
  MoreHorizontal,
  X,
  Zap,
  Image as ImageIcon,
  Edit3,
  AlertTriangle,
  RefreshCw,
  Receipt,
  Share2,
  Scale,
  Check,
  Info,
} from 'lucide-react-native';
import { RootStackParamList } from '../types/navigation';
import { Colors, Radius, Spacing, Typography } from '../theme/tokens';
import {
  AppButton,
  AppText,
  Card,
  InfoBanner,
  ScreenContainer,
  ScreenHeader,
  StatusBadge,
} from '../components/Primitives';
import { useAppState } from '../context/AppStateContext';
import { formatVND } from '../data/mockData';

// 17 · Phiếu lương · Danh sách
export const PayslipList17: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { payslips } = useAppState();

  return (
    <ScreenContainer>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4 }}>
        <AppText variant="title1">Phiếu lương</AppText>
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('IncomeReport57')}
            style={styles.utilPill}
          >
            <AppText variant="caption" color={Colors.primary} style={{ fontFamily: Typography.headline.fontFamily }}>
              Báo cáo
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('ExportReport64')}
            style={styles.iconCircle}
          >
            <MoreHorizontal size={18} color={Colors.ink} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Capture Banner */}
      <Card tone="soft" style={{ gap: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center' }}>
            <Calendar size={22} color={Colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="headline">Kỳ lương tháng 11</AppText>
            <AppText variant="subhead" color={Colors.ink2}>
              Nhận lương ngày 05/12 · còn 14 ngày
            </AppText>
          </View>
        </View>
        <AppButton
          label="Chụp phiếu lương"
          icon={<Camera size={18} color={Colors.onDark} />}
          onPress={() => navigation.navigate('ScanFrame18')}
        />
      </Card>

      {/* 3 larger stat cards */}
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Card style={styles.statBigCard}>
          <AppText variant="title1" style={{ fontSize: 26 }}>10</AppText>
          <AppText variant="subhead" color={Colors.ink2} style={{ marginTop: 4 }}>
            phiếu đã đối chiếu
          </AppText>
        </Card>
        <Card style={styles.statBigCard}>
          <AppText variant="title1" color={Colors.success} style={{ fontSize: 26 }}>9</AppText>
          <AppText variant="subhead" color={Colors.ink2} style={{ marginTop: 4 }}>
            phiếu khớp
          </AppText>
        </Card>
        <Card style={styles.statBigCard}>
          <AppText variant="title1" color={Colors.warn} style={{ fontSize: 26 }}>1</AppText>
          <AppText variant="subhead" color={Colors.ink2} style={{ marginTop: 4 }}>
            có chênh lệch
          </AppText>
        </Card>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <AppText variant="title3">Lịch sử</AppText>
        <AppText variant="footnote" color={Colors.ink3}>Năm 2026</AppText>
      </View>

      <Card style={{ paddingVertical: 6 }}>
        {payslips.map((p, idx) => (
          <View key={p.id}>
            <TouchableOpacity
              onPress={() =>
                p.status === 'mismatch'
                  ? navigation.navigate('CompareResult24', { payslipId: p.id })
                  : navigation.navigate('PayslipMatched27', { monthLabel: p.monthLabel })
              }
              style={styles.payslipRow}
            >
              <View style={styles.monthBadge}>
                <AppText variant="headline" style={{ fontSize: 15 }}>{p.monthCode}</AppText>
                <AppText variant="caption" color={Colors.ink3} style={{ fontSize: 10 }}>{p.year}</AppText>
              </View>
              <View style={{ flex: 1, gap: 6 }}>
                <AppText variant="headline" style={{ fontSize: 16 }}>
                  Thực lãnh {formatVND(p.netPay)}
                </AppText>
                <StatusBadge
                  label={p.statusText}
                  tone={p.status === 'mismatch' ? 'warn' : 'success'}
                />
              </View>
              <ChevronRight size={18} color={Colors.ink3} />
            </TouchableOpacity>
            {idx < payslips.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </Card>
    </ScreenContainer>
  );
};

// 18 · Chụp phiếu lương · Căn khung
export const ScanFrame18: React.FC<NativeStackScreenProps<RootStackParamList, 'ScanFrame18'>> = ({
  navigation,
}) => {
  const [mode, setMode] = useState<'Phiếu giấy' | 'Ảnh chụp màn hình' | 'PDF'>('Phiếu giấy');
  const [flash, setFlash] = useState(false);

  return (
    <View style={styles.cameraRoot}>
      <View style={styles.cameraHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cameraCircleBtn}>
          <X size={20} color="#FFFFFF" />
        </TouchableOpacity>
        <AppText variant="headline" color="#FFFFFF">Chụp phiếu lương</AppText>
        <TouchableOpacity
          onPress={() => setFlash((f) => !f)}
          style={[styles.cameraCircleBtn, flash && { backgroundColor: Colors.accent }]}
        >
          <Zap size={18} color={flash ? Colors.ink : '#FFFFFF'} />
        </TouchableOpacity>
      </View>

      {/* Viewfinder with tilted paper payslip */}
      <View style={styles.viewfinderWrap}>
        <View style={[styles.corner, styles.cTL]} />
        <View style={[styles.corner, styles.cTR]} />
        <View style={[styles.corner, styles.cBL]} />
        <View style={[styles.corner, styles.cBR]} />

        <View style={[styles.paperSlip, { transform: [{ rotate: '4deg' }] }]}>
          <AppText variant="caption" color={Colors.ink3} style={{ fontSize: 9 }}>
            CÔNG TY TNHH MAY THÀNH PHÁT
          </AppText>
          <AppText variant="headline" style={{ fontSize: 13, marginTop: 2 }}>
            PHIẾU LƯƠNG THÁNG 10/2026
          </AppText>
          <AppText variant="caption" color={Colors.ink2} style={{ fontSize: 9, marginBottom: 8 }}>
            Họ tên: Kevin De Bruyne · Mã NV: TP-03127 · Tổ may 3
          </AppText>
          {[
            ['Ngày công thực tế', '26'],
            ['Lương ngày công', '5.600.000'],
            ['Giờ tăng ca ngày thường', '26'],
            ['Tiền tăng ca ngày thường', '1.050.000'],
            ['Giờ tăng ca Chủ nhật', '8'],
            ['Tiền tăng ca Chủ nhật', '323.077'],
            ['Phụ cấp chuyên cần', '300.000'],
            ['BHXH 8% · BHYT 1,5% · BHTN 1%', '- 588.000'],
          ].map(([k, v]) => (
            <View key={k} style={styles.slipLine}>
              <AppText variant="caption" color={Colors.ink2} style={{ fontSize: 10 }}>{k}</AppText>
              <AppText variant="caption" style={{ fontSize: 10 }}>{v}</AppText>
            </View>
          ))}
          <View style={[styles.slipLine, { borderTopWidth: 1, borderTopColor: Colors.line, paddingTop: 6, marginTop: 4 }]}>
            <AppText variant="caption" style={{ fontFamily: Typography.headline.fontFamily, fontSize: 11 }}>
              THỰC LÃNH
            </AppText>
            <AppText variant="caption" style={{ fontFamily: Typography.headline.fontFamily, fontSize: 11 }}>
              6.685.077
            </AppText>
          </View>
        </View>
      </View>

      <View style={{ alignItems: 'center', gap: 16 }}>
        <View style={styles.cameraHintPill}>
          <Info size={14} color="#FFFFFF" />
          <AppText variant="footnote" color="#FFFFFF">Đặt cả tờ phiếu lương vào trong khung</AppText>
        </View>

        <View style={{ flexDirection: 'row', gap: 20 }}>
          {(['Phiếu giấy', 'Ảnh chụp màn hình', 'PDF'] as const).map((m) => (
            <TouchableOpacity key={m} onPress={() => setMode(m)}>
              <AppText variant="subhead" color={mode === m ? Colors.accent : 'rgba(255,255,255,0.65)'}>
                {m}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.shutterRow}>
          <TouchableOpacity
            onPress={() => navigation.navigate('ScanBlurry21')}
            style={styles.cameraSideBtn}
          >
            <ImageIcon size={20} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('ScanDetected19')}
            style={styles.shutterOuter}
          >
            <View style={styles.shutterInner} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('EditOcrNumber23', { fieldKey: 'sunday_ot_pay', label: 'Tiền tăng ca Chủ nhật', value: '323077' })}
            style={{ alignItems: 'center', gap: 4 }}
          >
            <Edit3 size={18} color="#FFFFFF" />
            <AppText variant="caption" color="#FFFFFF" style={{ fontSize: 11 }}>Nhập tay</AppText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

// 19 · Chụp phiếu lương · Đã nhận diện
export const ScanDetected19: React.FC<NativeStackScreenProps<RootStackParamList, 'ScanDetected19'>> = ({
  navigation,
}) => {
  return (
    <View style={styles.cameraRoot}>
      <View style={styles.cameraHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cameraCircleBtn}>
          <X size={20} color="#FFFFFF" />
        </TouchableOpacity>
        <StatusBadge label="Đã nhận diện 10 dòng" tone="success" />
        <View style={{ width: 40 }} />
      </View>

      <View style={[styles.paperSlip, { width: '84%', alignSelf: 'center', borderWidth: 2, borderColor: '#25B87B' }]}>
        <AppText variant="headline" color={Colors.primary}>
          PHIẾU LƯƠNG THÁNG 10/2026
        </AppText>
        <AppText variant="footnote" color={Colors.ink2} style={{ marginTop: 4 }}>
          Đã khoanh vùng tự động 10 dòng thu nhập & khấu trừ. 1 dòng chữ mờ cần bạn xác nhận.
        </AppText>
        <View style={{ height: 3, backgroundColor: '#25B87B', borderRadius: 2, marginVertical: 14 }} />
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Thực lãnh đọc được</AppText>
          <AppText variant="title3">6.685.077đ</AppText>
        </View>
      </View>

      <View style={{ gap: 10 }}>
        <AppButton
          label="Đọc số trên phiếu"
          onPress={() => navigation.replace('PayslipChecking20')}
        />
        <AppButton
          label="Thử trường hợp ảnh bị mờ"
          variant="text"
          onPress={() => navigation.navigate('ScanBlurry21')}
        />
      </View>
    </View>
  );
};

// 20 · Phiếu lương · Đang đối chiếu
export const PayslipChecking20: React.FC<NativeStackScreenProps<RootStackParamList, 'PayslipChecking20'>> = ({
  navigation,
}) => {
  useEffect(() => {
    const t = setTimeout(() => {
      navigation.replace('VerifyOcr22');
    }, 1100);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <ScreenContainer
      header={<ScreenHeader title="Đang đọc phiếu lương" onBack={() => navigation.goBack()} />}
    >
      <Card style={{ alignItems: 'center', paddingVertical: 48, gap: 16 }}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <AppText variant="title3">Đang trích xuất số liệu ngoại tuyến…</AppText>
        <AppText variant="subhead" color={Colors.ink2} align="center">
          FairWork đang đọc từng dòng thu nhập, giờ tăng ca và đối chiếu với 26 ngày công bạn đã ghi.
        </AppText>
        <AppButton label="Xem kết quả ngay" variant="soft" compact onPress={() => navigation.replace('VerifyOcr22')} />
      </Card>
    </ScreenContainer>
  );
};

// 21 · Phiếu lương · Ảnh bị mờ
export const ScanBlurry21: React.FC<NativeStackScreenProps<RootStackParamList, 'ScanBlurry21'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Ảnh hơi mờ" onBack={() => navigation.goBack()} />}
      footer={
        <View style={{ gap: 10 }}>
          <AppButton
            label="Chụp lại rõ hơn"
            icon={<Camera size={18} color={Colors.onDark} />}
            onPress={() => navigation.replace('ScanFrame18')}
          />
          <AppButton
            label="Vẫn đọc số hiện tại"
            variant="secondary"
            onPress={() => navigation.replace('VerifyOcr22')}
          />
        </View>
      }
    >
      <Card tone="warn" style={{ gap: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <AlertTriangle size={22} color={Colors.warn} />
          <AppText variant="headline" color={Colors.warn}>
            Giấy in nhiệt bị mờ ở dòng tăng ca
          </AppText>
        </View>
        <AppText variant="subhead" color={Colors.ink2}>
          Để máy đọc chính xác 100%, bạn hãy đặt phiếu lên mặt bàn phẳng, bật đèn và đưa camera lại gần hơn một chút.
        </AppText>
      </Card>
    </ScreenContainer>
  );
};

// 22 · Kiểm tra số đã đọc
export const VerifyOcr22: React.FC<NativeStackScreenProps<RootStackParamList, 'VerifyOcr22'>> = ({
  navigation,
}) => {
  const { ocrFields } = useAppState();
  const incomeFields = ocrFields.filter((f) => f.group === 'THU NHẬP');
  const deductionFields = ocrFields.filter((f) => f.group === 'KHẤU TRỪ');

  const formatFieldVal = (value: number, unit: string) =>
    unit === 'đ' ? formatVND(value) : `${value} ${unit}`;

  return (
    <ScreenContainer
      header={<ScreenHeader title="Kiểm tra số đã đọc" onBack={() => navigation.goBack()} />}
      footer={
        <View style={{ gap: 8 }}>
          <AppButton
            label="Đúng rồi, đối chiếu ngay"
            onPress={() => navigation.navigate('CompareResult24', { payslipId: 't10' })}
          />
          <AppText variant="footnote" color={Colors.ink3} align="center">
            Bạn vẫn có thể sửa sau khi đối chiếu
          </AppText>
        </View>
      }
    >
      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <View style={{ width: 52, height: 64, borderRadius: 10, backgroundColor: Colors.surface2, alignItems: 'center', justifyContent: 'center' }}>
          <Receipt size={22} color={Colors.ink2} />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <AppText variant="headline">Phiếu lương tháng 10/2026</AppText>
          <AppText variant="footnote" color={Colors.ink3}>
            Đọc được 10 dòng · 1 dòng cần xem lại
          </AppText>
          <TouchableOpacity
            onPress={() => navigation.navigate('ScanFrame18')}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}
          >
            <RefreshCw size={14} color={Colors.primary} />
            <AppText variant="footnote" color={Colors.primary} style={{ fontFamily: Typography.headline.fontFamily }}>
              Chụp lại
            </AppText>
          </TouchableOpacity>
        </View>
      </Card>

      <AppText variant="subhead" color={Colors.ink2}>
        Chạm vào số nếu máy đọc sai. Dòng có viền cam là dòng máy chưa chắc chắn.
      </AppText>

      <AppText variant="overline" color={Colors.ink3}>THU NHẬP</AppText>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {incomeFields.map((f, idx) => (
          <View key={f.key}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('EditOcrNumber23', {
                  fieldKey: f.key,
                  label: f.label,
                  value: String(Math.abs(f.value)),
                })
              }
              style={[
                styles.ocrRow,
                f.lowConfidence && {
                  backgroundColor: Colors.warnSoft,
                  borderWidth: 1,
                  borderColor: Colors.warnLine,
                },
              ]}
            >
              <View style={{ flex: 1, gap: 4 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <AppText variant="body" color={Colors.ink2} style={{ fontSize: 15 }}>
                    {f.label}
                  </AppText>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <AppText variant="headline">{formatFieldVal(f.value, f.unit)}</AppText>
                    {f.lowConfidence && <Edit3 size={15} color={Colors.warn} />}
                  </View>
                </View>
                {f.hint && (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <AlertTriangle size={14} color={Colors.warn} />
                    <AppText variant="footnote" color={Colors.warn}>
                      {f.hint}
                    </AppText>
                  </View>
                )}
              </View>
            </TouchableOpacity>
            {idx < incomeFields.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </Card>

      <AppText variant="overline" color={Colors.ink3}>KHẤU TRỪ</AppText>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {deductionFields.map((f, idx) => (
          <View key={f.key}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('EditOcrNumber23', {
                  fieldKey: f.key,
                  label: f.label,
                  value: String(Math.abs(f.value)),
                })
              }
              style={styles.ocrRow}
            >
              <AppText variant="body" color={Colors.ink2} style={{ flex: 1, fontSize: 15 }}>
                {f.label}
              </AppText>
              <AppText variant="headline">{formatFieldVal(f.value, f.unit)}</AppText>
            </TouchableOpacity>
            {idx < deductionFields.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </Card>
    </ScreenContainer>
  );
};

// 23 · Sửa số đã đọc
export const EditOcrNumber23: React.FC<NativeStackScreenProps<RootStackParamList, 'EditOcrNumber23'>> = ({
  navigation,
  route,
}) => {
  const { fieldKey = 'sunday_ot_pay', label = 'Tiền tăng ca Chủ nhật', value = '323077' } =
    route.params || {};
  const { updateOcrField, showToast } = useAppState();
  const [val, setVal] = useState(value);

  return (
    <ScreenContainer
      header={<ScreenHeader title="Sửa số trên phiếu" onBack={() => navigation.goBack()} />}
      footer={
        <AppButton
          label="Lưu số mới"
          onPress={() => {
            const num = Number(val.replace(/\D/g, '')) || 0;
            updateOcrField(fieldKey, num);
            showToast(`Đã cập nhật ${label}`);
            navigation.goBack();
          }}
        />
      }
    >
      <Card style={{ gap: 10 }}>
        <AppText variant="footnote" color={Colors.ink3}>Khoản đang sửa</AppText>
        <AppText variant="title3">{label}</AppText>
        <View style={styles.inputWrapFocused}>
          <TextInput
            value={val}
            onChangeText={(t) => setVal(t.replace(/\D/g, ''))}
            keyboardType="number-pad"
            style={[styles.textInput, { fontSize: 22, fontFamily: Typography.headline.fontFamily }]}
          />
          <AppText variant="body" color={Colors.ink3}>đ / giờ</AppText>
        </View>
        <InfoBanner text="Kiểm tra lại đúng chữ số in trên phiếu lương giấy rồi bấm Lưu số mới." />
      </Card>
    </ScreenContainer>
  );
};

// 24 · Kết quả đối chiếu
export const CompareResult24: React.FC<NativeStackScreenProps<RootStackParamList, 'CompareResult24'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={
        <ScreenHeader
          title="Kết quả đối chiếu"
          onBack={() => navigation.goBack()}
          rightElement={
            <TouchableOpacity
              onPress={() => navigation.navigate('PreviewStatement32')}
              style={styles.iconCircle}
            >
              <Share2 size={18} color={Colors.ink} />
            </TouchableOpacity>
          }
        />
      }
      footer={
        <View style={{ gap: 6 }}>
          <AppButton
            label="Xem cách xử lý"
            onPress={() => navigation.navigate('ActionSteps30')}
          />
          <AppButton
            label="Lưu lại, xử lý sau"
            variant="text"
            compact
            onPress={() => navigation.navigate('MainTabs', { initialTab: 'PayslipsTab' })}
          />
        </View>
      }
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Receipt size={15} color={Colors.ink3} />
        <AppText variant="footnote" color={Colors.ink3}>
          Phiếu lương tháng 10/2026 · đối chiếu lúc 20:14
        </AppText>
      </View>

      <Card tone="warn" style={{ gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <AlertTriangle size={18} color={Colors.warn} />
          <AppText variant="headline" color={Colors.warn} style={{ fontSize: 15 }}>
            Có thể bạn đang bị trả thiếu
          </AppText>
        </View>
        <AppText variant="display">269.231đ</AppText>
        <AppText variant="callout" color={Colors.ink2}>
          2 khoản tăng ca chưa khớp với giờ bạn đã ghi trong tháng 10.
        </AppText>

        <Card style={{ gap: 10 }}>
          <View style={styles.kvRow}>
            <AppText variant="subhead" color={Colors.ink2}>Giờ tăng ca bạn đã ghi</AppText>
            <AppText variant="headline">38 giờ</AppText>
          </View>
          <View style={styles.barTrack}>
            <View style={[styles.barFill, { width: '100%', backgroundColor: Colors.ink }]} />
          </View>
          <View style={styles.kvRow}>
            <AppText variant="subhead" color={Colors.ink2}>Giờ tăng ca trên phiếu lương</AppText>
            <AppText variant="headline">34 giờ</AppText>
          </View>
          <View style={styles.barTrack}>
            <View style={[styles.barFill, { width: '89%', backgroundColor: Colors.warn }]} />
          </View>
        </Card>
      </Card>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <AppText variant="title3">Chưa khớp</AppText>
        <AppText variant="footnote" color={Colors.ink3}>2 khoản</AppText>
      </View>

      <Card
        onPress={() => navigation.navigate('WeekdayOtDetail25')}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}
      >
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Tăng ca ngày thường</AppText>
          <AppText variant="footnote" color={Colors.ink3}>
            Bạn ghi 30 giờ · phiếu ghi 26 giờ
          </AppText>
        </View>
        <AppText variant="headline" color={Colors.warn}>+161.538đ</AppText>
        <ChevronRight size={18} color={Colors.ink3} />
      </Card>

      <Card
        onPress={() => navigation.navigate('SundayOtDetail26')}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}
      >
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Tăng ca Chủ nhật</AppText>
          <AppText variant="footnote" color={Colors.ink3}>
            Tính hệ số 150% thay vì 200%
          </AppText>
        </View>
        <AppText variant="headline" color={Colors.warn}>+107.692đ</AppText>
        <ChevronRight size={18} color={Colors.ink3} />
      </Card>
    </ScreenContainer>
  );
};

// 25 · Chi tiết · Tăng ca ngày thường
export const WeekdayOtDetail25: React.FC<NativeStackScreenProps<RootStackParamList, 'WeekdayOtDetail25'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Chi tiết khoản chênh lệch" onBack={() => navigation.goBack()} />}
      footer={
        <AppButton
          label="Thêm vào đề nghị bổ sung"
          onPress={() => navigation.navigate('WriteRequest31')}
        />
      }
    >
      <StatusBadge label="Thiếu 4 giờ đã ghi" tone="warn" />
      <AppText variant="title2">Tăng ca ngày thường · 30 giờ</AppText>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Card style={{ flex: 1 }}>
          <AppText variant="footnote" color={Colors.ink3}>Phiếu lương ghi</AppText>
          <AppText variant="title2" style={{ marginTop: 4 }}>26 giờ</AppText>
          <AppText variant="subhead" color={Colors.ink2}>1.050.000đ</AppText>
        </Card>
        <AppText variant="title3" color={Colors.ink3}>→</AppText>
        <Card style={{ flex: 1, backgroundColor: Colors.primarySoft, borderWidth: 1.5, borderColor: Colors.primary }}>
          <AppText variant="footnote" color={Colors.primary}>Bạn đã ghi</AppText>
          <AppText variant="title2" color={Colors.primary} style={{ marginTop: 4 }}>30 giờ</AppText>
          <AppText variant="subhead" color={Colors.primary}>1.211.538đ</AppText>
        </Card>
      </View>

      <Card tone="warn" style={styles.kvRow}>
        <AppText variant="headline" style={{ fontSize: 15 }}>Chênh lệch cần bổ sung</AppText>
        <AppText variant="title3" color={Colors.warn}>+161.538đ</AppText>
      </Card>

      <Card style={{ gap: 10 }}>
        <AppText variant="headline">Ngày có thể bị sót</AppText>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Thứ Tư, 07/10/2026</AppText>
          <AppText variant="headline">+2 giờ (80.769đ)</AppText>
        </View>
        <View style={styles.divider} />
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Thứ Tư, 14/10/2026</AppText>
          <AppText variant="headline">+2 giờ (80.769đ)</AppText>
        </View>
      </Card>

      <AppButton
        label="Xem đủ 12 ngày tăng ca tháng 10"
        variant="soft"
        onPress={() => navigation.navigate('WeekdayOtFull38')}
      />
    </ScreenContainer>
  );
};

// 26 · Chi tiết · Tăng ca Chủ nhật
export const SundayOtDetail26: React.FC<NativeStackScreenProps<RootStackParamList, 'SundayOtDetail26'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Chi tiết khoản chênh lệch" onBack={() => navigation.goBack()} />}
      footer={
        <AppButton
          label="Thêm vào đề nghị bổ sung"
          onPress={() => navigation.navigate('WriteRequest31')}
        />
      }
    >
      <StatusBadge label="Tính sai hệ số" tone="warn" />
      <AppText variant="title2">Tăng ca Chủ nhật · 8 giờ</AppText>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Card style={{ flex: 1 }}>
          <AppText variant="footnote" color={Colors.ink3}>Phiếu lương tính</AppText>
          <AppText variant="title1" style={{ marginTop: 4 }}>150%</AppText>
          <AppText variant="subhead" color={Colors.ink2}>323.077đ</AppText>
        </Card>
        <AppText variant="title3" color={Colors.ink3}>→</AppText>
        <Card style={{ flex: 1, backgroundColor: Colors.primarySoft, borderWidth: 1.5, borderColor: Colors.primary }}>
          <AppText variant="footnote" color={Colors.primary}>Theo luật, tối thiểu</AppText>
          <AppText variant="title1" color={Colors.primary} style={{ marginTop: 4 }}>200%</AppText>
          <AppText variant="subhead" color={Colors.primary}>430.769đ</AppText>
        </Card>
      </View>

      <Card tone="warn" style={styles.kvRow}>
        <AppText variant="headline" style={{ fontSize: 15 }}>Chênh lệch cần bổ sung</AppText>
        <AppText variant="title3" color={Colors.warn}>+107.692đ</AppText>
      </Card>

      <Card style={{ gap: 10 }}>
        <AppText variant="headline">Cách tính</AppText>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>26.923đ/giờ × 200%</AppText>
          <AppText variant="headline" style={{ fontSize: 15 }}>53.846đ/giờ</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>53.846đ × 8 giờ</AppText>
          <AppText variant="headline" style={{ fontSize: 15 }}>430.769đ</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>430.769đ − 323.077đ</AppText>
          <AppText variant="headline" style={{ fontSize: 15 }}>107.692đ</AppText>
        </View>
      </Card>

      <Card onPress={() => navigation.navigate('LegalArt98_39')} style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
        <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: Colors.surface2, alignItems: 'center', justifyContent: 'center' }}>
          <Scale size={20} color={Colors.ink} />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <AppText variant="headline" style={{ fontSize: 15 }}>Điều 98 · Bộ luật Lao động 2019</AppText>
          <AppText variant="footnote" color={Colors.ink2}>
            Làm thêm giờ vào ngày nghỉ hằng tuần được trả ít nhất bằng 200% tiền lương.
          </AppText>
          <AppText variant="subhead" color={Colors.primary} style={{ fontFamily: Typography.headline.fontFamily, marginTop: 2 }}>
            Xem căn cứ đầy đủ
          </AppText>
        </View>
      </Card>

      <AppText variant="headline">Bằng chứng bạn đã ghi</AppText>
      <Card style={{ gap: 8 }}>
        <View style={styles.kvRow}>
          <AppText variant="headline" style={{ fontSize: 15 }}>Chủ nhật, 04/10 · 4 giờ</AppText>
          <StatusBadge label="Có ảnh chấm công" tone="success" />
        </View>
        <View style={styles.kvRow}>
          <AppText variant="headline" style={{ fontSize: 15 }}>Chủ nhật, 18/10 · 4 giờ</AppText>
          <StatusBadge label="Có ảnh chấm công" tone="success" />
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 27 · Phiếu lương · Tháng 9 khớp
export const PayslipMatched27: React.FC<NativeStackScreenProps<RootStackParamList, 'PayslipMatched27'>> = ({
  navigation,
  route,
}) => {
  const monthLabel = route.params?.monthLabel || 'Tháng 09/2026';

  return (
    <ScreenContainer
      header={<ScreenHeader title={monthLabel} onBack={() => navigation.goBack()} />}
      footer={<AppButton label="Quay lại danh sách" onPress={() => navigation.goBack()} />}
    >
      <Card tone="soft" style={{ alignItems: 'center', paddingVertical: 24, gap: 8 }}>
        <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: Colors.success, alignItems: 'center', justifyContent: 'center' }}>
          <Check size={26} color="#FFFFFF" strokeWidth={2.5} />
        </View>
        <AppText variant="title2" color={Colors.success}>Phiếu lương đã khớp</AppText>
        <AppText variant="subhead" color={Colors.ink2} align="center">
          Mọi khoản tăng ca, phụ cấp và khấu trừ bảo hiểm đều trùng khớp với giờ công bạn đã ghi.
        </AppText>
      </Card>

      <Card style={{ gap: 10 }}>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Lương cơ bản (26 ngày)</AppText>
          <AppText variant="headline">5.600.000đ</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Tăng ca ngày thường (24 giờ · 150%)</AppText>
          <AppText variant="headline">969.231đ</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Phụ cấp chuyên cần & xăng xe</AppText>
          <AppText variant="headline">531.077đ</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>Khấu trừ BHXH · BHYT · BHTN</AppText>
          <AppText variant="headline">-588.000đ</AppText>
        </View>
        <View style={styles.divider} />
        <View style={styles.kvRow}>
          <AppText variant="headline">Thực lãnh</AppText>
          <AppText variant="title3" color={Colors.primary}>6.512.308đ</AppText>
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 38 · Chi tiết · Tăng ca ngày thường · Đủ 12 ngày
export const WeekdayOtFull38: React.FC<NativeStackScreenProps<RootStackParamList, 'WeekdayOtFull38'>> = ({
  navigation,
}) => {
  const days = [
    ['02/10', '2 giờ', 'Đã khớp'],
    ['05/10', '3 giờ', 'Đã khớp'],
    ['07/10', '2 giờ', 'Thiếu trên phiếu'],
    ['09/10', '3 giờ', 'Đã khớp'],
    ['12/10', '2 giờ', 'Đã khớp'],
    ['14/10', '2 giờ', 'Thiếu trên phiếu'],
    ['16/10', '3 giờ', 'Đã khớp'],
    ['19/10', '3 giờ', 'Đã khớp'],
    ['21/10', '2 giờ', 'Đã khớp'],
    ['23/10', '3 giờ', 'Đã khớp'],
    ['26/10', '2 giờ', 'Đã khớp'],
    ['28/10', '3 giờ', 'Đã khớp'],
  ];

  return (
    <ScreenContainer
      header={<ScreenHeader title="12 ngày tăng ca tháng 10" onBack={() => navigation.goBack()} />}
    >
      <Card style={{ gap: 10 }}>
        {days.map(([d, h, st], i) => (
          <View key={d}>
            <View style={styles.kvRow}>
              <View>
                <AppText variant="headline" style={{ fontSize: 15 }}>Ngày {d}/2026</AppText>
                <AppText variant="footnote" color={Colors.ink3}>{h} · 150%</AppText>
              </View>
              <StatusBadge label={st} tone={st.includes('Thiếu') ? 'warn' : 'success'} />
            </View>
            {i < days.length - 1 && <View style={[styles.divider, { marginTop: 10 }]} />}
          </View>
        ))}
      </Card>
    </ScreenContainer>
  );
};

// 39 · Căn cứ pháp lý · Điều 98
export const LegalArt98_39: React.FC<NativeStackScreenProps<RootStackParamList, 'LegalArt98_39'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Căn cứ pháp lý" onBack={() => navigation.goBack()} />}
      footer={<AppButton label="Đã hiểu" onPress={() => navigation.goBack()} />}
    >
      <View style={{ gap: 6 }}>
        <AppText variant="title1" style={{ fontSize: 24, lineHeight: 30 }}>
          Điều 98. Tiền lương làm thêm giờ, làm việc vào ban đêm
        </AppText>
        <AppText variant="subhead" color={Colors.ink3}>
          Bộ luật Lao động 2019 · Luật số 45/2019/QH14
        </AppText>
      </View>

      <Card style={{ gap: 10 }}>
        <AppText variant="overline" color={Colors.primary}>KHOẢN 1 · LÀM THÊM GIỜ</AppText>
        <AppText variant="headline">• Ngày thường: ít nhất 150%</AppText>
        <AppText variant="headline">• Ngày nghỉ hằng tuần: ít nhất 200%</AppText>
        <AppText variant="headline">• Ngày nghỉ lễ, Tết, ngày nghỉ có hưởng lương: ít nhất 300%</AppText>
        <AppText variant="footnote" color={Colors.ink2}>
          Chưa kể tiền lương của ngày lễ, Tết, ngày nghỉ có hưởng lương đối với người hưởng lương ngày.
        </AppText>
      </Card>

      <Card style={{ gap: 8 }}>
        <AppText variant="overline" color={Colors.primary}>KHOẢN 2 · LÀM VIỆC BAN ĐÊM</AppText>
        <AppText variant="headline">• Được trả thêm ít nhất 30% tiền lương</AppText>
        <AppText variant="footnote" color={Colors.ink2}>
          Tính theo tiền lương của công việc đang làm vào ban ngày.
        </AppText>
      </Card>

      <Card style={{ gap: 8 }}>
        <AppText variant="overline" color={Colors.primary}>KHOẢN 3 · LÀM THÊM GIỜ VÀO BAN ĐÊM</AppText>
        <AppText variant="headline">• Ngoài khoản 1 và 2, được trả thêm 20%</AppText>
        <AppText variant="footnote" color={Colors.ink2}>
          Tính trên tiền lương của công việc làm vào ban ngày của ngày làm việc đó.
        </AppText>
      </Card>

      <InfoBanner text="Nội dung được tóm tắt cho dễ đọc. Khi cần dẫn chiếu chính thức, hãy dùng nguyên văn của Bộ luật Lao động 2019." />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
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
  payslipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  statBigCard: {
    flex: 1,
    paddingVertical: 18,
    paddingHorizontal: 14,
    minHeight: 102,
    justifyContent: 'space-between',
  },
  monthBadge: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: Colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: { height: 1, backgroundColor: Colors.line },
  kvRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cameraRoot: {
    flex: 1,
    backgroundColor: Colors.darkStage,
    paddingHorizontal: 20,
    paddingTop: 52,
    paddingBottom: 34,
    justifyContent: 'space-between',
  },
  cameraHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cameraCircleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewfinderWrap: {
    position: 'relative',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  corner: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderColor: '#FFFFFF',
  },
  cTL: { top: 0, left: 6, borderTopWidth: 3.5, borderLeftWidth: 3.5, borderTopLeftRadius: 10 },
  cTR: { top: 0, right: 6, borderTopWidth: 3.5, borderRightWidth: 3.5, borderTopRightRadius: 10 },
  cBL: { bottom: 0, left: 6, borderBottomWidth: 3.5, borderLeftWidth: 3.5, borderBottomLeftRadius: 10 },
  cBR: { bottom: 0, right: 6, borderBottomWidth: 3.5, borderRightWidth: 3.5, borderBottomRightRadius: 10 },
  paperSlip: {
    backgroundColor: '#E8E7E1',
    borderRadius: 10,
    padding: 16,
    width: '92%',
    gap: 4,
  },
  slipLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cameraHintPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radius.pill,
  },
  shutterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '86%',
  },
  cameraSideBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterOuter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FFFFFF',
  },
  ocrRow: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputWrapFocused: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: Radius.md,
    paddingHorizontal: 16,
    height: 56,
  },
  textInput: {
    flex: 1,
    color: Colors.ink,
  },
  barTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.surface2,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
  },
});
