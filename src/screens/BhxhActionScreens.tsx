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
  RefreshCw,
  AlertTriangle,
  Check,
  X,
  Clock,
  Building2,
  Sparkles,
  Edit3,
  Users,
  Lock,
  Share2,
  Copy,
  FileText,
  Image as ImageIcon,
  MessageSquare,
  ChevronDown,
  MoreHorizontal,
} from 'lucide-react-native';
import { RootStackParamList } from '../types/navigation';
import { Colors, Radius, Spacing, Typography } from '../theme/tokens';
import {
  AppButton,
  AppText,
  Card,
  InfoBanner,
  PickerSheetModal,
  ScreenContainer,
  ScreenHeader,
  StatusBadge,
} from '../components/Primitives';
import { useAppState } from '../context/AppStateContext';
import { formatVND } from '../data/mockData';

// 28 · Bảo hiểm xã hội
export const BhxhScreen28: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { bhxh2026, showToast } = useAppState();
  const [selectedYear, setSelectedYear] = useState(2026);

  const unpaidMonths = bhxh2026.filter((m) => m.status === 'unpaid');
  const unpaidTotal = unpaidMonths.reduce((s, m) => s + m.deductedAmount, 0);

  return (
    <ScreenContainer>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4 }}>
        <View style={{ flex: 1 }}>
          <AppText variant="title1">Bảo hiểm xã hội</AppText>
          <AppText variant="footnote" color={Colors.ink3}>
            Đồng bộ từ VssID · 20/11/2026
          </AppText>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('BhxhProfile65')}
          style={styles.utilPill}
        >
          <AppText variant="caption" color={Colors.primary} style={{ fontFamily: Typography.headline.fontFamily }}>
            Hồ sơ
          </AppText>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => showToast('Đã đồng bộ dữ liệu VssID mới nhất')}
          style={[styles.iconCircle, { marginLeft: 8 }]}
        >
          <RefreshCw size={18} color={Colors.ink} />
        </TouchableOpacity>
      </View>

      {/* Progress summary */}
      <Card style={{ gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6 }}>
          <AppText variant="display">40</AppText>
          <AppText variant="body" color={Colors.ink2}>/ 44 tháng đã được ghi nhận</AppText>
        </View>
        <View style={{ flexDirection: 'row', gap: 4, height: 10 }}>
          <View style={{ flex: 40, backgroundColor: Colors.success, borderRadius: 5 }} />
          <View style={{ flex: 3, backgroundColor: Colors.danger, borderRadius: 5 }} />
          <View style={{ flex: 1, backgroundColor: Colors.line, borderRadius: 5 }} />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: Colors.success }]} />
            <AppText variant="footnote" color={Colors.ink2}>40 đã ghi nhận</AppText>
          </View>
          <View style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: Colors.danger }]} />
            <AppText variant="footnote" color={Colors.ink2}>{unpaidMonths.length} chưa nộp</AppText>
          </View>
          <View style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: Colors.line }]} />
            <AppText variant="footnote" color={Colors.ink2}>1 đang chờ</AppText>
          </View>
        </View>
      </Card>

      {/* Alert Card */}
      <Card tone="danger" style={{ gap: 12 }}>
        <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
          <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center' }}>
            <AlertTriangle size={20} color={Colors.danger} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="headline" color={Colors.danger}>
              {unpaidMonths.length} tháng công ty chưa nộp
            </AppText>
            <AppText variant="footnote" color={Colors.ink2}>
              Tháng 06, 07, 08/2026
            </AppText>
          </View>
        </View>
        <AppText variant="subhead" color={Colors.ink}>
          Lương của bạn đã bị trừ {formatVND(unpaidTotal)} cho 3 tháng này, nhưng cơ quan BHXH chưa ghi nhận khoản đóng nào.
        </AppText>
        <TouchableOpacity
          onPress={() => navigation.navigate('ActionSteps30')}
          style={styles.dangerBtn}
        >
          <AppText variant="headline" color="#FFFFFF" style={{ fontSize: 15 }}>
            Xem cách xử lý
          </AppText>
        </TouchableOpacity>
      </Card>

      {/* Year switcher pills */}
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {[2026, 2025, 2024, 2023].map((yr) => (
          <TouchableOpacity
            key={yr}
            onPress={() => setSelectedYear(yr)}
            style={[
              styles.yearChip,
              selectedYear === yr && { backgroundColor: Colors.primary, borderColor: Colors.primary },
            ]}
          >
            <AppText variant="caption" color={selectedYear === yr ? '#FFFFFF' : Colors.ink2}>
              {yr}
            </AppText>
          </TouchableOpacity>
        ))}
      </View>

      {/* 12-Month Grid */}
      <Card style={{ gap: 12 }}>
        <View style={styles.kvRow}>
          <AppText variant="headline">Năm {selectedYear}</AppText>
          <AppText variant="footnote" color={Colors.ink3}>Mức đóng 588.000đ/tháng</AppText>
        </View>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {bhxh2026.map((m) => {
            const effectiveStatus = selectedYear < 2026 ? 'paid' : m.status;
            const bg =
              effectiveStatus === 'paid'
                ? Colors.successSoft
                : effectiveStatus === 'unpaid'
                ? Colors.dangerSoft
                : effectiveStatus === 'pending'
                ? Colors.surface2
                : Colors.surface;
            const fg =
              effectiveStatus === 'paid'
                ? Colors.success
                : effectiveStatus === 'unpaid'
                ? Colors.danger
                : Colors.ink3;
            const label =
              effectiveStatus === 'paid'
                ? 'Đã đóng'
                : effectiveStatus === 'unpaid'
                ? 'Chưa nộp'
                : effectiveStatus === 'pending'
                ? 'Đang chờ'
                : 'Chưa đến';

            return (
              <TouchableOpacity
                key={m.month}
                disabled={effectiveStatus === 'upcoming'}
                onPress={() =>
                  navigation.navigate('BhxhMonthDetail29', { month: m.month, year: selectedYear })
                }
                style={[
                  styles.monthCell,
                  { backgroundColor: bg },
                  effectiveStatus === 'upcoming' && { borderWidth: 1, borderStyle: 'dashed', borderColor: Colors.line },
                ]}
              >
                <View style={styles.kvRow}>
                  <AppText variant="headline" style={{ fontSize: 13 }} color={effectiveStatus === 'upcoming' ? Colors.ink3 : Colors.ink}>
                    {m.shortLabel}
                  </AppText>
                  {effectiveStatus === 'paid' && <Check size={14} color={Colors.success} />}
                  {effectiveStatus === 'unpaid' && <X size={14} color={Colors.danger} />}
                  {effectiveStatus === 'pending' && <Clock size={14} color={Colors.ink2} />}
                </View>
                <AppText variant="caption" color={fg} style={{ fontSize: 11, marginTop: 6 }}>
                  {label}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 29 · BHXH · Chi tiết tháng
export const BhxhMonthDetail29: React.FC<NativeStackScreenProps<RootStackParamList, 'BhxhMonthDetail29'>> = ({
  navigation,
  route,
}) => {
  const { month = 6, year = 2026 } = route.params || {};
  const { bhxh2026 } = useAppState();
  const data = bhxh2026.find((m) => m.month === month) || bhxh2026[5];
  const isUnpaid = year === 2026 && data.status === 'unpaid';

  return (
    <ScreenContainer
      header={
        <ScreenHeader
          title={`Tháng ${String(month).padStart(2, '0')}/${year}`}
          onBack={() => navigation.goBack()}
        />
      }
      footer={
        <AppButton
          label={isUnpaid ? 'Đưa vào đề nghị' : 'Quay lại'}
          onPress={() => (isUnpaid ? navigation.navigate('WriteRequest31') : navigation.goBack())}
        />
      }
    >
      <Card tone={isUnpaid ? 'danger' : 'soft'} style={{ gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          {isUnpaid ? <AlertTriangle size={18} color={Colors.danger} /> : <Check size={18} color={Colors.success} />}
          <AppText variant="headline" color={isUnpaid ? Colors.danger : Colors.success} style={{ fontSize: 15 }}>
            {isUnpaid ? 'Chưa được ghi nhận' : 'Đã ghi nhận đầy đủ'}
          </AppText>
        </View>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Card style={{ flex: 1, padding: 14 }}>
            <AppText variant="footnote" color={Colors.ink3}>Phiếu lương đã trừ</AppText>
            <AppText variant="title3" style={{ marginTop: 4 }}>{formatVND(data.deductedAmount)}</AppText>
          </Card>
          <Card style={{ flex: 1, padding: 14 }}>
            <AppText variant="footnote" color={Colors.ink3}>VssID ghi nhận</AppText>
            <AppText variant="title3" color={isUnpaid ? Colors.danger : Colors.success} style={{ marginTop: 4 }}>
              {isUnpaid ? '0đ' : formatVND(data.deductedAmount)}
            </AppText>
          </Card>
        </View>

        <AppText variant="subhead" color={Colors.ink2}>
          {isUnpaid
            ? `Lương tháng ${String(month).padStart(2, '0')} đã trừ phần bảo hiểm của bạn, nhưng đến 20/11/2026 cơ quan BHXH vẫn chưa nhận được khoản đóng nào cho tháng này.`
            : `Khoản đóng tháng ${String(month).padStart(2, '0')}/${year} đã được ghi nhận chính thức trên hệ thống VssID.`}
        </AppText>
      </Card>

      <AppText variant="title3">Phần bị trừ trên phiếu lương</AppText>
      <Card style={{ gap: 10 }}>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>BHXH 8%</AppText>
          <AppText variant="headline">448.000đ</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>BHYT 1,5%</AppText>
          <AppText variant="headline">84.000đ</AppText>
        </View>
        <View style={styles.kvRow}>
          <AppText variant="subhead" color={Colors.ink2}>BHTN 1%</AppText>
          <AppText variant="headline">56.000đ</AppText>
        </View>
        <View style={styles.divider} />
        <View style={styles.kvRow}>
          <AppText variant="headline">Phần bạn đóng</AppText>
          <AppText variant="title3">588.000đ</AppText>
        </View>
      </Card>

      <InfoBanner text="Công ty còn phải đóng thêm phần của công ty (21,5%) là 1.204.000đ cho tháng này." />

      <Card style={{ gap: 10 }}>
        <AppText variant="headline">Mốc thời gian</AppText>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={[styles.dot, { backgroundColor: Colors.success }]} />
          <AppText variant="subhead" color={Colors.ink2}>
            05/{String(month + 1).padStart(2, '0')}/{year} · Phiếu lương đã trừ 588.000đ
          </AppText>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={[styles.dot, { backgroundColor: isUnpaid ? Colors.danger : Colors.success }]} />
          <AppText variant="subhead" color={Colors.ink2}>
            20/11/{year} · {isUnpaid ? 'VssID vẫn báo chưa nộp' : 'VssID đã xác nhận'}
          </AppText>
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 30 · Cách xử lý từng bước
export const ActionSteps30: React.FC<NativeStackScreenProps<RootStackParamList, 'ActionSteps30'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer
      header={<ScreenHeader title="Cách xử lý" onBack={() => navigation.goBack()} />}
    >
      <AppText variant="title1">3 bước để đề nghị bổ sung quyền lợi</AppText>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <StatusBadge label="Lương thiếu 269.231đ" tone="warn" />
        <StatusBadge label="BHXH chưa nộp 3 tháng" tone="danger" />
      </View>

      <Card style={{ gap: 18 }}>
        {/* Step 1 */}
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={{ alignItems: 'center' }}>
            <View style={[styles.stepBadge, { backgroundColor: Colors.primary }]}>
              <AppText variant="caption" color="#FFFFFF">1</AppText>
            </View>
            <View style={styles.stepConnector} />
          </View>
          <View style={{ flex: 1, gap: 8 }}>
            <AppText variant="headline">Hỏi lại phòng Nhân sự</AppText>
            <AppText variant="subhead" color={Colors.ink2}>
              Gửi bảng đối chiếu, đề nghị kiểm tra và phản hồi trong 7 ngày làm việc.
            </AppText>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Sparkles size={14} color={Colors.ink3} />
              <AppText variant="footnote" color={Colors.ink3}>
                Phần lớn trường hợp được giải quyết ở bước này
              </AppText>
            </View>
            <AppButton
              label="Soạn đề nghị"
              icon={<Edit3 size={16} color="#FFFFFF" />}
              compact
              onPress={() => navigation.navigate('WriteRequest31')}
              style={{ alignSelf: 'flex-start', paddingHorizontal: 18 }}
            />
          </View>
        </View>

        {/* Step 2 */}
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={{ alignItems: 'center' }}>
            <View style={[styles.stepBadge, { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.line }]}>
              <AppText variant="caption" color={Colors.ink2}>2</AppText>
            </View>
            <View style={styles.stepConnector} />
          </View>
          <View style={{ flex: 1, gap: 4 }}>
            <AppText variant="headline">Nhờ Công đoàn cơ sở</AppText>
            <AppText variant="subhead" color={Colors.ink2}>
              Nếu quá 7 ngày chưa có phản hồi, hoặc lời giải thích chưa thỏa đáng.
            </AppText>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}>
              <Users size={14} color={Colors.ink3} />
              <AppText variant="footnote" color={Colors.ink3}>
                Công đoàn Cty May Thành Phát · Nhà B
              </AppText>
            </View>
          </View>
        </View>

        {/* Step 3 */}
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={[styles.stepBadge, { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.line }]}>
            <AppText variant="caption" color={Colors.ink2}>3</AppText>
          </View>
          <View style={{ flex: 1, gap: 4 }}>
            <AppText variant="headline">Gửi cơ quan có thẩm quyền</AppText>
            <AppText variant="subhead" color={Colors.ink2}>
              Hòa giải viên lao động (về tiền lương) hoặc cơ quan BHXH nơi công ty đóng (về bảo hiểm).
            </AppText>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}>
              <Building2 size={14} color={Colors.ink3} />
              <AppText variant="footnote" color={Colors.ink3}>
                App hướng dẫn hồ sơ khi bạn đến bước này
              </AppText>
            </View>
          </View>
        </View>
      </Card>

      <Card onPress={() => navigation.navigate('MyEvidence70')} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: Colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
          <Lock size={20} color={Colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="headline">Bộ bằng chứng của bạn</AppText>
          <AppText variant="footnote" color={Colors.ink2}>
            38 lần ghi giờ · 6 ảnh · 1 phiếu lương. Chỉ lưu trên máy. Bạn quyết định gửi gì.
          </AppText>
        </View>
      </Card>
    </ScreenContainer>
  );
};

// 31 · Soạn đề nghị
export const WriteRequest31: React.FC<NativeStackScreenProps<RootStackParamList, 'WriteRequest31'>> = ({
  navigation,
}) => {
  const { requestState, updateRequestState, profile, showToast } = useAppState();
  const [recipientModal, setRecipientModal] = useState(false);

  const politeLetter = `Kính gửi ${requestState.recipient.split(' · ')[0]},\n\nEm là ${profile.fullName}, mã NV ${profile.employeeCode}, ${profile.team}. Khi đối chiếu phiếu lương tháng 10/2026 với giờ làm thực tế, em thấy 2 khoản có thể chưa đúng:\n\n• Tăng ca ngày thường: phiếu ghi 26 giờ, em làm 30 giờ (thêm 2 giờ ngày 07/10 và 2 giờ ngày 14/10).\n• Tăng ca Chủ nhật 04/10 và 18/10 đang tính 150%, theo Điều 98 Bộ luật Lao động là ít nhất 200%.\n\nTổng chênh lệch khoảng 269.231đ. Em gửi kèm bảng đối chiếu và ảnh chấm công, mong phòng kiểm tra giúp và phản hồi trước ngày 28/11.`;

  const shortLetter = `Gửi ${requestState.recipient.split(' · ')[0]},\nEm là ${profile.fullName} (${profile.employeeCode}). Phiếu lương tháng 10 bị thiếu 4 giờ tăng ca ngày thường (+161.538đ) và tính sai hệ số tăng ca Chủ nhật 150% thay vì 200% (+107.692đ). Tổng chênh lệch 269.231đ. Mong phòng xem xét bổ sung giúp em.`;

  const letterText = requestState.tone === 'Lịch sự, đầy đủ' ? politeLetter : shortLetter;

  return (
    <ScreenContainer
      header={<ScreenHeader title="Đề nghị kiểm tra lương" closeIcon onBack={() => navigation.goBack()} />}
      footer={
        <View style={{ gap: 8 }}>
          <AppButton
            label="Chia sẻ đề nghị"
            icon={<Share2 size={18} color="#FFFFFF" />}
            onPress={() => navigation.navigate('RequestPrepared33')}
          />
          <AppButton
            label="Sao chép nội dung"
            variant="text"
            icon={<Copy size={16} color={Colors.primary} />}
            compact
            onPress={() => showToast('Đã sao chép nội dung đề nghị')}
          />
        </View>
      }
    >
      <TouchableOpacity onPress={() => setRecipientModal(true)} style={styles.recipientBox}>
        <AppText variant="footnote" color={Colors.ink3}>Gửi đến</AppText>
        <AppText variant="headline" style={{ flex: 1, fontSize: 15 }} numberOfLines={1}>
          {requestState.recipient}
        </AppText>
        <ChevronDown size={18} color={Colors.ink2} />
      </TouchableOpacity>

      <View style={{ gap: 8 }}>
        <AppText variant="subhead" color={Colors.ink2}>Giọng văn</AppText>
        <View style={styles.segmentWrap}>
          {(['Lịch sự, đầy đủ', 'Ngắn gọn'] as const).map((tone) => {
            const active = requestState.tone === tone;
            return (
              <TouchableOpacity
                key={tone}
                onPress={() => updateRequestState({ tone })}
                style={[styles.segmentBtn, active && styles.segmentBtnActive]}
              >
                <AppText variant="headline" color={active ? Colors.ink : Colors.ink2} style={{ fontSize: 14 }}>
                  {tone}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <Card style={{ gap: 12 }}>
        <View style={styles.kvRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Sparkles size={15} color={Colors.primary} />
            <AppText variant="footnote" color={Colors.primary} style={{ fontFamily: Typography.headline.fontFamily }}>
              Soạn sẵn từ kết quả đối chiếu
            </AppText>
          </View>
          <TouchableOpacity onPress={() => showToast('Đang bật chế độ chỉnh sửa trực tiếp')}>
            <AppText variant="footnote" color={Colors.ink2}>Sửa</AppText>
          </TouchableOpacity>
        </View>
        <View style={styles.divider} />
        <AppText variant="subhead" style={{ lineHeight: 22 }}>{letterText}</AppText>
      </Card>

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Card
          onPress={() => navigation.navigate('PreviewStatement32')}
          style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12 }}
        >
          <FileText size={18} color={Colors.primary} />
          <AppText variant="footnote" style={{ fontFamily: Typography.headline.fontFamily }}>
            PDF · 2 trang
          </AppText>
        </Card>
        <Card
          onPress={() => navigation.navigate('MyEvidence70')}
          style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12 }}
        >
          <ImageIcon size={18} color={Colors.primary} />
          <AppText variant="footnote" style={{ fontFamily: Typography.headline.fontFamily }}>
            4 ảnh chấm công
          </AppText>
        </Card>
      </View>

      <PickerSheetModal
        visible={recipientModal}
        title="Chọn nơi gửi đề nghị"
        selectedValue={requestState.recipient}
        options={[
          { label: 'Phòng Nhân sự · May Thành Phát', value: 'Phòng Nhân sự · May Thành Phát' },
          { label: 'Tổ trưởng Tổ may 3', value: 'Tổ trưởng Tổ may 3' },
          { label: 'Công đoàn cơ sở · Nhà B', value: 'Công đoàn cơ sở · Nhà B' },
        ]}
        onSelect={(v) => updateRequestState({ recipient: v })}
        onClose={() => setRecipientModal(false)}
      />
    </ScreenContainer>
  );
};

// 32 · Xem trước bảng đối chiếu
export const PreviewStatement32: React.FC<NativeStackScreenProps<RootStackParamList, 'PreviewStatement32'>> = ({
  navigation,
}) => {
  const { profile, showToast } = useAppState();

  return (
    <ScreenContainer
      header={
        <ScreenHeader
          title="Bảng đối chiếu tháng 10"
          closeIcon
          onBack={() => navigation.goBack()}
          rightElement={
            <TouchableOpacity
              onPress={() => showToast('Đã mở bảng chia sẻ PDF qua Zalo / Tin nhắn')}
              style={styles.iconCircle}
            >
              <Share2 size={18} color={Colors.ink} />
            </TouchableOpacity>
          }
        />
      }
      footer={
        <View style={{ gap: 8 }}>
          <AppButton
            label="Chia sẻ file PDF"
            icon={<Share2 size={18} color="#FFFFFF" />}
            onPress={() => navigation.navigate('RequestPrepared33')}
          />
          <AppButton
            label="Lưu vào Tệp"
            variant="text"
            compact
            onPress={() => showToast('Đã lưu bảng đối chiếu vào Tệp trên điện thoại')}
          />
        </View>
      }
    >
      <Card style={{ padding: 18, gap: 12 }}>
        <View style={{ alignItems: 'center', gap: 2 }}>
          <AppText variant="caption" style={{ fontFamily: Typography.headline.fontFamily }}>
            CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
          </AppText>
          <AppText variant="caption" color={Colors.ink3}>Độc lập - Tự do - Hạnh phúc</AppText>
          <AppText variant="headline" style={{ marginTop: 10 }}>
            BẢNG ĐỐI CHIẾU TIỀN LƯƠNG THÁNG 10/2026
          </AppText>
        </View>

        <View>
          <AppText variant="caption" color={Colors.ink2}>
            Người lao động: {profile.fullName} · Mã NV: {profile.employeeCode}
          </AppText>
          <AppText variant="caption" color={Colors.ink2}>
            Đơn vị: {profile.team}, {profile.company}
          </AppText>
        </View>

        <View style={styles.divider} />

        {[
          ['Khoản', 'Tự ghi', 'Phiếu lương', false],
          ['Ngày công', '26', '26', false],
          ['Giờ tăng ca ngày thường', '30', '26', true],
          ['Hệ số tăng ca Chủ nhật', '200%', '150%', true],
          ['Tiền tăng ca ngày thường', '1.211.538', '1.050.000', true],
          ['Tiền tăng ca Chủ nhật', '430.769', '323.077', true],
          ['Phụ cấp chuyên cần', '300.000', '300.000', false],
        ].map(([k, a, b, hl], idx) => (
          <View
            key={String(k)}
            style={[
              styles.pdfRow,
              Boolean(hl) && { backgroundColor: Colors.warnSoft, borderRadius: 6, paddingHorizontal: 6 },
            ]}
          >
            <AppText variant="caption" style={{ flex: 2, fontFamily: idx === 0 ? Typography.headline.fontFamily : Typography.caption.fontFamily }}>
              {k}
            </AppText>
            <AppText variant="caption" style={{ flex: 1, textAlign: 'right', fontFamily: idx === 0 ? Typography.headline.fontFamily : Typography.caption.fontFamily }}>
              {a}
            </AppText>
            <AppText variant="caption" style={{ flex: 1, textAlign: 'right', fontFamily: idx === 0 ? Typography.headline.fontFamily : Typography.caption.fontFamily }}>
              {b}
            </AppText>
          </View>
        ))}

        <View style={styles.divider} />
        <View style={styles.kvRow}>
          <AppText variant="headline" style={{ fontSize: 14 }}>Chênh lệch đề nghị bổ sung</AppText>
          <AppText variant="headline" color={Colors.warn}>269.231đ</AppText>
        </View>
        <AppText variant="caption" color={Colors.ink3}>
          Căn cứ: Điều 98 Bộ luật Lao động 2019. Kèm theo: 4 ảnh bảng chấm công.
        </AppText>
      </Card>
      <AppText variant="footnote" color={Colors.ink3} align="center">Trang 1 / 2</AppText>
    </ScreenContainer>
  );
};

// 33 · Đã chuẩn bị xong
export const RequestPrepared33: React.FC<NativeStackScreenProps<RootStackParamList, 'RequestPrepared33'>> = ({
  navigation,
}) => {
  const { showToast } = useAppState();

  return (
    <ScreenContainer
      header={<ScreenHeader title="Đã chuẩn bị xong" onBack={() => navigation.goBack()} />}
      footer={
        <View style={{ gap: 10 }}>
          <AppButton
            label="Mở theo dõi đề nghị"
            onPress={() => navigation.replace('RequestTracker34')}
          />
          <AppButton
            label="Gửi qua Zalo / Tin nhắn"
            variant="secondary"
            onPress={() => showToast('Đã sao chép văn bản & đính kèm file PDF để gửi qua Zalo')}
          />
        </View>
      }
    >
      <Card tone="soft" style={{ alignItems: 'center', paddingVertical: 28, gap: 10 }}>
        <View style={{ width: 58, height: 58, borderRadius: 29, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' }}>
          <Check size={28} color="#FFFFFF" strokeWidth={2.5} />
        </View>
        <AppText variant="title2" color={Colors.primary}>Hồ sơ đề nghị đã sẵn sàng</AppText>
        <AppText variant="subhead" color={Colors.ink2} align="center">
          Bao gồm đơn đề nghị, bảng đối chiếu PDF 2 trang và 4 ảnh chấm công. Hạn phản hồi đề nghị: 28/11/2026.
        </AppText>
      </Card>
    </ScreenContainer>
  );
};

// 34 · Theo dõi đề nghị
export const RequestTracker34: React.FC<NativeStackScreenProps<RootStackParamList, 'RequestTracker34'>> = ({
  navigation,
}) => {
  const { requestState, showToast } = useAppState();

  return (
    <ScreenContainer
      header={
        <ScreenHeader
          title="Đề nghị tháng 11"
          onBack={() => navigation.goBack()}
          rightElement={
            <TouchableOpacity
              onPress={() => navigation.navigate('DossierDetail74')}
              style={styles.iconCircle}
            >
              <MoreHorizontal size={18} color={Colors.ink} />
            </TouchableOpacity>
          }
        />
      }
      footer={
        <View style={{ gap: 8 }}>
          <AppButton
            label="Ghi phản hồi của công ty"
            icon={<MessageSquare size={18} color="#FFFFFF" />}
            onPress={() => navigation.navigate('CompanyReply35')}
          />
          <AppButton
            label="Nhắc lại phòng Nhân sự"
            variant="text"
            compact
            onPress={() => showToast('Đã đặt nhắc gửi tin nhắn hỏi lại lúc 08:00 ngày mai')}
          />
        </View>
      }
    >
      <Card style={{ gap: 12 }}>
        <View style={styles.kvRow}>
          <StatusBadge
            label={requestState.status}
            tone={requestState.status === 'Đã trả bù' ? 'success' : 'warn'}
          />
          <AppText variant="footnote" color={Colors.ink3}>Gửi {requestState.sentDate}</AppText>
        </View>
        <AppText variant="title2">
          {requestState.status === 'Đã trả bù'
            ? 'Công ty đã xác nhận trả bù vào kỳ lương tới'
            : `Phòng Nhân sự còn ${requestState.daysLeft} ngày làm việc để trả lời`}
        </AppText>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: requestState.status === 'Đã trả bù' ? '100%' : '45%' }]} />
        </View>
        <View style={styles.kvRow}>
          <AppText variant="footnote" color={Colors.ink3}>Ngày 3</AppText>
          <AppText variant="footnote" color={Colors.ink3}>Hạn {requestState.deadlineDate}</AppText>
        </View>
      </Card>

      <Card style={{ gap: 16 }}>
        <AppText variant="headline">Diễn biến</AppText>
        {[
          { done: true, active: false, title: 'Đã gửi đề nghị', sub: '21/11 · Qua Zalo, kèm bảng đối chiếu PDF' },
          { done: true, active: false, title: 'Tổ trưởng xác nhận đã chuyển', sub: '24/11 · Bạn tự ghi lại' },
          { done: false, active: true, title: 'Hạn phòng Nhân sự phản hồi', sub: '28/11 · Sẽ nhắc bạn lúc 8:00' },
          { done: false, active: false, title: 'Nhờ Công đoàn cơ sở', sub: 'Sau đó · Nếu chưa được giải quyết' },
        ].map((item, idx) => (
          <View key={item.title} style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ alignItems: 'center' }}>
              <View
                style={[
                  styles.timelineDot,
                  item.done && { backgroundColor: Colors.primary, borderColor: Colors.primary },
                  item.active && { borderColor: Colors.warn, borderWidth: 3 },
                ]}
              >
                {item.done && <Check size={12} color="#FFFFFF" strokeWidth={3} />}
              </View>
              {idx < 3 && <View style={styles.stepConnector} />}
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="headline" color={item.done || item.active ? Colors.ink : Colors.ink3} style={{ fontSize: 15 }}>
                {item.title}
              </AppText>
              <AppText variant="footnote" color={Colors.ink3}>{item.sub}</AppText>
            </View>
          </View>
        ))}
      </Card>

      <Card onPress={() => navigation.navigate('WriteRequest31')} style={styles.kvRow}>
        <AppText variant="headline" style={{ fontSize: 15 }}>Nội dung đề nghị</AppText>
        <AppText variant="subhead" color={Colors.primary}>Xem lại</AppText>
      </Card>
    </ScreenContainer>
  );
};

// 35 · Ghi phản hồi của công ty
export const CompanyReply35: React.FC<NativeStackScreenProps<RootStackParamList, 'CompanyReply35'>> = ({
  navigation,
}) => {
  const { requestState, updateRequestState, showToast } = useAppState();
  const [selected, setSelected] = useState<'Đã trả bù' | 'Đang chờ phản hồi' | 'Đã phản hồi'>('Đã trả bù');
  const [note, setNote] = useState(requestState.companyNote || 'Phòng Nhân sự xác nhận sẽ cộng 269.231đ vào kỳ lương 05/12.');

  return (
    <ScreenContainer
      header={<ScreenHeader title="Ghi phản hồi của công ty" onBack={() => navigation.goBack()} />}
      footer={
        <AppButton
          label="Lưu kết quả phản hồi"
          onPress={() => {
            updateRequestState({ status: selected, companyNote: note });
            showToast('Đã lưu phản hồi của công ty');
            if (selected === 'Đã trả bù') {
              navigation.replace('BackpayReceived76');
            } else {
              navigation.goBack();
            }
          }}
        />
      }
    >
      <AppText variant="title2">Công ty trả lời thế nào?</AppText>
      {([
        ['Đã trả bù', 'Công ty đồng ý bổ sung tiền thiếu / đóng bù BHXH'],
        ['Đã phản hồi', 'Hẹn kiểm tra lại bảng chấm công tuần sau'],
        ['Đang chờ phản hồi', 'Chưa có câu trả lời rõ ràng, cần nhờ Công đoàn'],
      ] as const).map(([val, desc]) => {
        const active = selected === val;
        return (
          <Card
            key={val}
            onPress={() => setSelected(val)}
            style={active ? { borderWidth: 1.5, borderColor: Colors.primary, backgroundColor: Colors.primarySoft } : undefined}
          >
            <AppText variant="headline" color={active ? Colors.primary : Colors.ink}>{val}</AppText>
            <AppText variant="subhead" color={Colors.ink2} style={{ marginTop: 4 }}>{desc}</AppText>
          </Card>
        );
      })}

      <View style={{ gap: 8 }}>
        <AppText variant="subhead" color={Colors.ink2}>Ghi chú thêm</AppText>
        <TextInput
          value={note}
          onChangeText={setNote}
          multiline
          style={styles.textarea}
        />
      </View>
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
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  dangerBtn: {
    backgroundColor: Colors.danger,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    alignSelf: 'flex-start',
  },
  yearChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.line,
    backgroundColor: Colors.surface,
  },
  kvRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  monthCell: {
    width: '23%',
    borderRadius: 12,
    padding: 10,
  },
  divider: { height: 1, backgroundColor: Colors.line },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepConnector: {
    width: 1.5,
    flex: 1,
    backgroundColor: Colors.line,
    marginVertical: 4,
    minHeight: 24,
  },
  recipientBox: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.line,
    paddingHorizontal: 14,
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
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
  segmentBtnActive: { backgroundColor: Colors.surface },
  pdfRow: {
    flexDirection: 'row',
    paddingVertical: 5,
    alignItems: 'center',
  },
  progressTrack: {
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.surface2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  timelineDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.line,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textarea: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.line,
    padding: 14,
    minHeight: 96,
    textAlignVertical: 'top',
    fontFamily: Typography.subhead.fontFamily,
    fontSize: 15,
    color: Colors.ink,
  },
});
