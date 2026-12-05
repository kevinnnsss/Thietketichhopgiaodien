import React from 'react';
import Svg, { Rect, Path, Defs, LinearGradient, Stop, Ellipse } from 'react-native-svg';
import { Colors } from '../theme/tokens';

interface FairTimeLogoProps {
  size?: number;
  variant?: 'white' | 'brand';
}

/**
 * Official FairTime vector mark extracted from Figma `Bảng / Logo` (`1:802`)
 * 10 clock ticks + check mark + golden payday dot (#E8B54A)
 */
export const FairTimeLogo: React.FC<FairTimeLogoProps> = ({
  size = 48,
  variant = 'brand',
}) => {
  const strokeColor = variant === 'white' ? Colors.primary : '#FFFFFF';

  return (
    <Svg width={size} height={size} viewBox="0 0 96 96" fill="none">
      <Defs>
        <LinearGradient id="fairtimeGrad" x1="16" y1="16" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#177A5F" />
          <Stop offset="1" stopColor="#073A2D" />
        </LinearGradient>
      </Defs>
      <Rect
        width="96"
        height="96"
        rx="26.88"
        fill={variant === 'white' ? '#FFFFFF' : 'url(#fairtimeGrad)'}
      />
      {variant === 'brand' && (
        <Ellipse cx="48" cy="-9.6" rx="62.4" ry="43.2" fill="#FFFFFF" fillOpacity={0.07} />
      )}
      <Path d="M48 29.25V18.75" stroke={strokeColor} strokeWidth={6.3} strokeLinecap="round" />
      <Path d="M66.75 48H77.25" stroke={strokeColor} strokeWidth={6.3} strokeLinecap="round" />
      <Path d="M66.84 58.875L73.335 62.625" stroke={strokeColor} strokeWidth={5.1} strokeLinecap="round" opacity={0.55} />
      <Path d="M58.875 66.84L62.625 73.335" stroke={strokeColor} strokeWidth={5.1} strokeLinecap="round" opacity={0.55} />
      <Path d="M48 66.75V77.25" stroke={strokeColor} strokeWidth={6.3} strokeLinecap="round" />
      <Path d="M37.125 66.84L33.375 73.335" stroke={strokeColor} strokeWidth={5.1} strokeLinecap="round" opacity={0.55} />
      <Path d="M29.16 58.875L22.665 62.625" stroke={strokeColor} strokeWidth={5.1} strokeLinecap="round" opacity={0.55} />
      <Path d="M29.25 48H18.75" stroke={strokeColor} strokeWidth={6.3} strokeLinecap="round" />
      <Path d="M29.16 37.125L22.665 33.375" stroke={strokeColor} strokeWidth={5.1} strokeLinecap="round" opacity={0.55} />
      <Path d="M37.125 29.16L33.375 22.665" stroke={strokeColor} strokeWidth={5.1} strokeLinecap="round" opacity={0.55} />
      <Path
        d="M40.35 48.3L46.35 54.3L60.45 38.7"
        stroke={strokeColor}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M67.5 35.85C70.0681 35.85 72.15 33.7681 72.15 31.2C72.15 28.6319 70.0681 26.55 67.5 26.55C64.9319 26.55 62.85 28.6319 62.85 31.2C62.85 33.7681 64.9319 35.85 67.5 35.85Z"
        fill={Colors.accent}
      />
    </Svg>
  );
};
