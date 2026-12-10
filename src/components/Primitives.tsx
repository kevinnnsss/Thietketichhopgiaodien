import React from 'react';
import {
  View,
  Text,
  TextProps,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ViewStyle,
  Modal,
  Pressable,
  Switch,
  Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ChevronLeft,
  ChevronRight,
  Info,
  Home,
  Calendar,
  Receipt,
  ShieldCheck,
  X,
  Check,
  Play,
  LogOut,
  Clock,
} from 'lucide-react-native';
import { Colors, Radius, Shadows, Spacing, Typography } from '../theme/tokens';
import { useAppState } from '../context/AppStateContext';
import { ShiftActionState } from '../data/mockData';
import { InFramePortal, useInFrameOverlay } from './IPhone17Frame';

type TypoVariant = keyof typeof Typography;

interface AppTextProps extends TextProps {
  variant?: TypoVariant;
  color?: string;
  align?: 'left' | 'center' | 'right';
}

export const AppText: React.FC<AppTextProps> = ({
  variant = 'body',
  color = Colors.ink,
  align,
  style,
  children,
  ...rest
}) => {
  const { profile } = useAppState();
  const base = Typography[variant];
  const scale = profile.largeTextMode ? 1.18 : 1;

  return (
    <Text
      style={[
        base,
        {
          fontSize: Math.round(base.fontSize * scale),
          lineHeight: Math.round(base.lineHeight * scale),
          color,
          textAlign: align,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
};

export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'text' | 'danger';

interface AppButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  icon?: React.ReactNode;
  disabled?: boolean;
  style?: ViewStyle;
  compact?: boolean;
}

export const AppButton: React.FC<AppButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  icon,
  disabled = false,
  style,
  compact = false,
}) => {
  const bgMap: Record<ButtonVariant, string> = {
    primary: Colors.primary,
    secondary: Colors.surface,
    soft: Colors.primarySoft,
    text: 'transparent',
    danger: Colors.dangerSoft,
  };
  const textMap: Record<ButtonVariant, string> = {
    primary: Colors.onDark,
    secondary: Colors.ink,
    soft: Colors.primary,
    text: Colors.primary,
    danger: Colors.danger,
  };

  return (
    <TouchableOpacity
      activeOpacity={0.82}
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.buttonBase,
        compact && styles.buttonCompact,
        {
          backgroundColor: bgMap[variant],
          borderWidth: variant === 'secondary' ? 1 : 0,
          borderColor: Colors.line,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {icon && <View style={{ marginRight: 8 }}>{icon}</View>}
      <AppText variant="headline" color={textMap[variant]}>
        {label}
      </AppText>
    </TouchableOpacity>
  );
};

export type BadgeTone = 'neutral' | 'brand' | 'success' | 'warn' | 'danger';

interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  dot?: boolean;
  style?: ViewStyle;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  tone = 'neutral',
  dot = true,
  style,
}) => {
  const map: Record<BadgeTone, { bg: string; fg: string }> = {
    neutral: { bg: Colors.surface2, fg: Colors.ink2 },
    brand: { bg: Colors.primarySoft, fg: Colors.primary },
    success: { bg: Colors.successSoft, fg: Colors.success },
    warn: { bg: Colors.warnSoft, fg: Colors.warn },
    danger: { bg: Colors.dangerSoft, fg: Colors.danger },
  };
  const { bg, fg } = map[tone];
  return (
    <View style={[styles.badge, { backgroundColor: bg }, style]}>
      {dot && <View style={[styles.badgeDot, { backgroundColor: fg }]} />}
      <AppText variant="caption" color={fg} style={{ fontFamily: Typography.headline.fontFamily }}>
        {label}
      </AppText>
    </View>
  );
};

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  tone?: 'white' | 'soft' | 'warn' | 'danger' | 'brand' | 'sunken';
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  tone = 'white',
}) => {
  const bgMap = {
    white: Colors.surface,
    soft: Colors.primarySoft,
    warn: Colors.warnSoft,
    danger: Colors.dangerSoft,
    brand: Colors.primary,
    sunken: Colors.surface2,
  };
  const borderColor =
    tone === 'warn'
      ? Colors.warnLine
      : tone === 'danger'
      ? Colors.dangerLine
      : undefined;

  const cardStyle = [
    styles.card,
    { backgroundColor: bgMap[tone] },
    borderColor ? { borderWidth: 1, borderColor } : undefined,
    tone === 'white' ? Shadows.card : undefined,
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={cardStyle}>
        {children}
      </TouchableOpacity>
    );
  }
  return <View style={cardStyle}>{children}</View>;
};

interface ScreenHeaderProps {
  title?: string;
  onBack?: () => void;
  closeIcon?: boolean;
  rightElement?: React.ReactNode;
  badgeText?: string;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  onBack,
  closeIcon = false,
  rightElement,
  badgeText,
}) => {
  return (
    <View style={styles.header}>
      <View style={styles.headerSide}>
        {onBack && (
          <TouchableOpacity activeOpacity={0.8} onPress={onBack} style={styles.circleBtn}>
            {closeIcon ? (
              <X size={20} color={Colors.ink} strokeWidth={2} />
            ) : (
              <ChevronLeft size={22} color={Colors.ink} strokeWidth={2} />
            )}
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.headerCenter}>
        {title ? (
          <AppText variant="headline" numberOfLines={1} align="center">
            {title}
          </AppText>
        ) : null}
      </View>

      <View style={[styles.headerSide, { alignItems: 'flex-end' }]}>
        {rightElement ? (
          rightElement
        ) : badgeText ? (
          <AppText variant="footnote" color={Colors.ink3}>
            {badgeText}
          </AppText>
        ) : null}
      </View>
    </View>
  );
};

export const StepProgressBar: React.FC<{ step: 1 | 2 | 3 }> = ({ step }) => {
  return (
    <View style={styles.stepRow}>
      {[1, 2, 3].map((idx) => (
        <View
          key={idx}
          style={[
            styles.stepSegment,
            { backgroundColor: idx <= step ? Colors.primary : Colors.line },
          ]}
        />
      ))}
    </View>
  );
};

export const InfoBanner: React.FC<{ text: string; style?: ViewStyle }> = ({ text, style }) => (
  <View style={[styles.infoBanner, style]}>
    <Info size={18} color={Colors.ink2} strokeWidth={1.8} style={{ marginTop: 2 }} />
    <AppText variant="footnote" color={Colors.ink2} style={{ flex: 1 }}>
      {text}
    </AppText>
  </View>
);

interface ListRowProps {
  icon?: React.ReactNode;
  iconBg?: string;
  title: string;
  subtitle?: string;
  rightText?: string;
  rightColor?: string;
  showChevron?: boolean;
  onPress?: () => void;
  danger?: boolean;
  rightElement?: React.ReactNode;
}

export const ListRow: React.FC<ListRowProps> = ({
  icon,
  iconBg = Colors.surface2,
  title,
  subtitle,
  rightText,
  rightColor = Colors.ink2,
  showChevron = true,
  onPress,
  danger = false,
  rightElement,
}) => {
  const inner = (
    <View style={styles.listRow}>
      {icon && <View style={[styles.rowIconBox, { backgroundColor: iconBg }]}>{icon}</View>}
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="body" color={danger ? Colors.danger : Colors.ink} style={{ fontFamily: Typography.headline.fontFamily, fontSize: 15 }}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="footnote" color={Colors.ink2}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {rightText ? (
        <AppText variant="subhead" color={rightColor} style={{ marginRight: showChevron ? 4 : 0 }}>
          {rightText}
        </AppText>
      ) : null}
      {rightElement}
      {showChevron && !rightElement && <ChevronRight size={18} color={Colors.ink3} />}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.75} onPress={onPress}>
        {inner}
      </TouchableOpacity>
    );
  }
  return inner;
};

export const BrandSwitch: React.FC<{
  value: boolean;
  onValueChange: (val: boolean) => void;
}> = ({ value, onValueChange }) => (
  <Switch
    value={value}
    onValueChange={onValueChange}
    trackColor={{ false: Colors.line, true: Colors.primary }}
    thumbColor="#FFFFFF"
  />
);

/**
 * 5-slot FairWork Bottom Tab Bar with 4-state Center Action Button:
 * - not_started: solid emerald "Vào ca"
 * - working: outlined emerald "Ra ca"
 * - overtime: warm amber "Tăng ca"
 * - saved: soft green "Đã lưu"
 */
export const FairWorkTabBar: React.FC<{
  active: 'HomeTab' | 'CalendarTab' | 'PayslipsTab' | 'BhxhTab';
  onSelect: (tab: 'HomeTab' | 'CalendarTab' | 'PayslipsTab' | 'BhxhTab') => void;
  shiftState?: ShiftActionState;
  onCenterPress?: () => void;
  insideSafeArea?: boolean;
}> = ({ active, onSelect, shiftState = 'working', onCenterPress, insideSafeArea = false }) => {
  const leftItems: Array<{
    key: 'HomeTab' | 'CalendarTab';
    label: string;
    Icon: typeof Home;
  }> = [
    { key: 'HomeTab', label: 'Hôm nay', Icon: Home },
    { key: 'CalendarTab', label: 'Ngày công', Icon: Calendar },
  ];

  const rightItems: Array<{
    key: 'PayslipsTab' | 'BhxhTab';
    label: string;
    Icon: typeof Receipt;
  }> = [
    { key: 'PayslipsTab', label: 'Phiếu lương', Icon: Receipt },
    { key: 'BhxhTab', label: 'BHXH', Icon: ShieldCheck },
  ];

  const centerConfig: Record<
    ShiftActionState,
    { label: string; bg: string; borderColor?: string; iconColor: string; textColor: string; Icon: typeof Play }
  > = {
    not_started: {
      label: 'Vào ca',
      bg: Colors.primary,
      iconColor: '#FFFFFF',
      textColor: Colors.primary,
      Icon: Play,
    },
    working: {
      label: 'Ra ca',
      bg: Colors.surface,
      borderColor: Colors.primary,
      iconColor: Colors.primary,
      textColor: Colors.primary,
      Icon: LogOut,
    },
    overtime: {
      label: 'Tăng ca',
      bg: '#C26A0A',
      iconColor: '#FFFFFF',
      textColor: '#C26A0A',
      Icon: Clock,
    },
    saved: {
      label: 'Đã lưu',
      bg: Colors.successSoft,
      borderColor: Colors.success,
      iconColor: Colors.success,
      textColor: Colors.success,
      Icon: Check,
    },
  };

  const insets = useSafeAreaInsets();
  const bottomInset = !insideSafeArea
    ? Platform.OS === 'web'
      ? 24
      : Math.max(insets.bottom, 8)
    : 8;

  const cfg = centerConfig[shiftState];

  return (
    <View
      style={[
        styles.bottomTabBar,
        { height: 62 + bottomInset, paddingBottom: bottomInset },
      ]}
    >
      {leftItems.map(({ key, label, Icon }) => {
        const isActive = active === key;
        const color = isActive ? Colors.primary : Colors.ink3;
        return (
          <TouchableOpacity
            key={key}
            activeOpacity={0.8}
            onPress={() => onSelect(key)}
            style={styles.bottomTabItem}
          >
            <Icon size={21} color={color} strokeWidth={isActive ? 2.2 : 1.75} />
            <AppText
              variant="caption"
              color={color}
              style={{ fontSize: 10.5, fontFamily: isActive ? Typography.headline.fontFamily : Typography.caption.fontFamily }}
            >
              {label}
            </AppText>
          </TouchableOpacity>
        );
      })}

      {/* Center Circular Action Button */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onCenterPress}
        style={styles.centerSlot}
      >
        <View
          style={[
            styles.centerCircle,
            { backgroundColor: cfg.bg },
            cfg.borderColor ? { borderWidth: 2, borderColor: cfg.borderColor } : undefined,
          ]}
        >
          <cfg.Icon size={20} color={cfg.iconColor} strokeWidth={2.2} />
        </View>
        <AppText
          variant="caption"
          color={cfg.textColor}
          style={{ fontSize: 10.5, fontFamily: Typography.headline.fontFamily, marginTop: 2 }}
        >
          {cfg.label}
        </AppText>
      </TouchableOpacity>

      {rightItems.map(({ key, label, Icon }) => {
        const isActive = active === key;
        const color = isActive ? Colors.primary : Colors.ink3;
        return (
          <TouchableOpacity
            key={key}
            activeOpacity={0.8}
            onPress={() => onSelect(key)}
            style={styles.bottomTabItem}
          >
            <Icon size={21} color={color} strokeWidth={isActive ? 2.2 : 1.75} />
            <AppText
              variant="caption"
              color={color}
              style={{ fontSize: 10.5, fontFamily: isActive ? Typography.headline.fontFamily : Typography.caption.fontFamily }}
            >
              {label}
            </AppText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export const BottomTabBarInline: React.FC<{
  active: 'HomeTab' | 'CalendarTab' | 'PayslipsTab' | 'BhxhTab';
  onSelect: (tab: 'HomeTab' | 'CalendarTab' | 'PayslipsTab' | 'BhxhTab') => void;
}> = ({ active, onSelect }) => {
  const { shiftActionState } = useAppState();
  return (
    <FairWorkTabBar
      active={active}
      onSelect={onSelect}
      shiftState={shiftActionState}
      onCenterPress={() => onSelect('HomeTab')}
      insideSafeArea
    />
  );
};

interface ScreenContainerProps {
  children: React.ReactNode;
  scroll?: boolean;
  bg?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  contentStyle?: ViewStyle;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  scroll = true,
  bg = Colors.bg,
  header,
  footer,
  contentStyle,
}) => {
  const { toastMessage } = useAppState();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]} edges={['top', 'bottom']}>
      {header}
      {scroll ? (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[styles.scrollContent, contentStyle]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, contentStyle]}>{children}</View>
      )}
      {footer ? <View style={styles.footerWrap}>{footer}</View> : null}
      {toastMessage ? (
        <View style={styles.toast}>
          <Check size={16} color={Colors.onDark} strokeWidth={2.5} />
          <AppText variant="footnote" color={Colors.onDark} style={{ flex: 1 }}>
            {toastMessage}
          </AppText>
        </View>
      ) : null}
    </SafeAreaView>
  );
};

interface PickerOption {
  label: string;
  subtitle?: string;
  value: string;
}

const FrameModalWrapper: React.FC<{
  id: string;
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ id, visible, onClose, children }) => {
  const inFrame = useInFrameOverlay();
  if (Platform.OS === 'web' && inFrame) {
    return (
      <InFramePortal id={id} visible={visible}>
        {children}
      </InFramePortal>
    );
  }
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      {children}
    </Modal>
  );
};

/**
 * Constrained cleanly inside the iPhone 17 frame on Web (via InFramePortal)
 * and native Modal on iOS/Android.
 */
export const PickerSheetModal: React.FC<{
  visible: boolean;
  title: string;
  options: PickerOption[];
  selectedValue?: string;
  onSelect: (value: string) => void;
  onClose: () => void;
}> = ({ visible, title, options, selectedValue, onSelect, onClose }) => {
  const modalId = React.useId();
  return (
    <FrameModalWrapper id={`picker-${modalId}`} visible={visible} onClose={onClose}>
      <Pressable style={styles.modalBackdrop} onPress={onClose}>
        <Pressable style={styles.sheetBox} onPress={(e) => e.stopPropagation()}>
          <View style={styles.sheetHandle} />
          <View style={styles.sheetHead}>
            <AppText variant="title3" style={{ flex: 1 }}>{title}</AppText>
            <TouchableOpacity onPress={onClose} style={styles.circleBtnSmall}>
              <X size={18} color={Colors.ink} />
            </TouchableOpacity>
          </View>
          <View style={{ gap: 8 }}>
            {options.map((opt) => {
              const active = opt.value === selectedValue;
              return (
                <TouchableOpacity
                  key={opt.value}
                  activeOpacity={0.8}
                  onPress={() => {
                    onSelect(opt.value);
                    onClose();
                  }}
                  style={[
                    styles.sheetOption,
                    active && { backgroundColor: Colors.primarySoft, borderColor: Colors.primary },
                  ]}
                >
                  <View style={{ flex: 1 }}>
                    <AppText variant="headline" color={active ? Colors.primary : Colors.ink} style={{ fontSize: 15 }}>
                      {opt.label}
                    </AppText>
                    {opt.subtitle && (
                      <AppText variant="footnote" color={Colors.ink2}>
                        {opt.subtitle}
                      </AppText>
                    )}
                  </View>
                  {active && <Check size={18} color={Colors.primary} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </Pressable>
      </Pressable>
    </FrameModalWrapper>
  );
};

export const ConfirmModal: React.FC<{
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}> = ({ visible, title, message, confirmLabel = 'Xác nhận', danger = false, onConfirm, onCancel }) => {
  const modalId = React.useId();
  return (
    <FrameModalWrapper id={`confirm-${modalId}`} visible={visible} onClose={onCancel}>
      <Pressable style={styles.modalCenterBackdrop} onPress={onCancel}>
        <Pressable style={styles.dialogBox} onPress={(e) => e.stopPropagation()}>
          <AppText variant="title3">{title}</AppText>
          <AppText variant="subhead" color={Colors.ink2} style={{ marginTop: 8, marginBottom: 20 }}>
            {message}
          </AppText>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <AppButton label="Huỷ" variant="secondary" onPress={onCancel} style={{ flex: 1 }} />
            <AppButton
              label={confirmLabel}
              variant={danger ? 'danger' : 'primary'}
              onPress={onConfirm}
              style={{ flex: 1 }}
            />
          </View>
        </Pressable>
      </Pressable>
    </FrameModalWrapper>
  );
};

/**
 * 11 · Kết thúc tăng ca (bảng xác nhận nhanh)
 */
export const EndOvertimeModal: React.FC<{
  visible: boolean;
  onSaveNow: () => void;
  onEditHours: () => void;
  onClose: () => void;
}> = ({ visible, onSaveNow, onEditHours, onClose }) => {
  const modalId = React.useId();
  return (
    <FrameModalWrapper id={`end-ot-${modalId}`} visible={visible} onClose={onClose}>
      <Pressable style={styles.modalBackdrop} onPress={onClose}>
        <Pressable style={styles.sheetBox} onPress={(e) => e.stopPropagation()}>
          <View style={styles.sheetHandle} />
          <View style={styles.sheetHead}>
            <AppText variant="title3">Kết thúc tăng ca hôm nay?</AppText>
            <TouchableOpacity onPress={onClose} style={styles.circleBtnSmall}>
              <X size={18} color={Colors.ink} />
            </TouchableOpacity>
          </View>
          <Card tone="soft" style={{ marginBottom: 14, gap: 4 }}>
            <AppText variant="footnote" color={Colors.primary}>
              Tự động ghi nhận từ 16:30 đến 19:30
            </AppText>
            <AppText variant="title2" color={Colors.primary}>
              3 giờ tăng ca · +121.154đ
            </AppText>
            <AppText variant="footnote" color={Colors.ink2}>
              Áp dụng hệ số ngày thường 150% (Điều 98 BLLĐ)
            </AppText>
          </Card>
          <View style={{ gap: 10 }}>
            <AppButton label="Lưu ngay (+121.154đ)" onPress={onSaveNow} />
            <AppButton label="Sửa giờ chi tiết" variant="secondary" onPress={onEditHours} />
          </View>
        </Pressable>
      </Pressable>
    </FrameModalWrapper>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scrollContent: {
    paddingHorizontal: Spacing.page,
    paddingBottom: Spacing.xxl,
    gap: Spacing.lg,
  },
  footerWrap: {
    paddingHorizontal: Spacing.page,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.page,
    paddingVertical: Spacing.sm,
    minHeight: 54,
  },
  headerSide: { width: 72, justifyContent: 'center' },
  headerCenter: { flex: 1, alignItems: 'center' },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleBtnSmall: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonBase: {
    height: 54,
    borderRadius: Radius.md,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonCompact: {
    height: 44,
    borderRadius: 14,
    paddingHorizontal: 16,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  badgeDot: { width: 6, height: 6, borderRadius: 3 },
  card: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  stepRow: {
    flexDirection: 'row',
    gap: 8,
    flex: 1,
    maxWidth: 180,
  },
  stepSegment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: Colors.surface2,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  rowIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomTabBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.line,
    paddingTop: 6,
    paddingBottom: 8,
    paddingHorizontal: 6,
    height: 70,
  },
  bottomTabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingBottom: 2,
  },
  centerSlot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: -20,
  },
  centerCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.floating,
  },
  toast: {
    position: 'absolute',
    bottom: 84,
    left: 20,
    right: 20,
    backgroundColor: Colors.primaryDeep,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    ...Shadows.floating,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  sheetBox: {
    width: '100%',
    maxWidth: 402,
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    paddingHorizontal: Spacing.page,
    paddingTop: 10,
    paddingBottom: 34,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.line,
    alignSelf: 'center',
    marginBottom: 14,
  },
  sheetHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sheetOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.line,
    backgroundColor: Colors.surface,
  },
  modalCenterBackdrop: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  dialogBox: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: 20,
  },
});
