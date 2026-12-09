import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, Platform, useWindowDimensions } from 'react-native';
import Svg, { Rect, Path } from 'react-native-svg';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { Colors, FontFamily } from '../theme/tokens';

const SCREEN_W = 402;
const SCREEN_H = 874;
const BEZEL = 12;
const OUTER_W = SCREEN_W + BEZEL * 2;
const OUTER_H = SCREEN_H + BEZEL * 2;

const DARK_STATUS_ROUTES = new Set([
  'Splash01',
  'LockReminder09',
  'ScanFrame18',
  'ScanDetected19',
]);

interface OverlayEntry {
  id: string;
  node: React.ReactNode;
}

interface InFrameOverlayContextValue {
  mountOverlay: (id: string, node: React.ReactNode) => void;
  unmountOverlay: (id: string) => void;
}

const InFrameOverlayContext = createContext<InFrameOverlayContextValue | null>(null);

export const useInFrameOverlay = () => useContext(InFrameOverlayContext);

/**
 * Helper component: renders children inside the iPhone 17 inner screen on Web
 * so bottom sheets and dialogs stay strictly inside the 402x874 phone bezel.
 */
export const InFramePortal: React.FC<{ id: string; visible: boolean; children: React.ReactNode }> = ({
  id,
  visible,
  children,
}) => {
  const ctx = useInFrameOverlay();

  useEffect(() => {
    if (!ctx) return;
    if (visible) {
      ctx.mountOverlay(id, children);
    } else {
      ctx.unmountOverlay(id);
    }
    return () => {
      ctx.unmountOverlay(id);
    };
  }, [ctx, id, visible, children]);

  return null;
};

interface IPhone17FrameProps {
  currentRouteName?: string;
  children: React.ReactNode;
}

/**
 * Renders an authentic iPhone 17 (402x874) hardware shell on Web with:
 * - Brushed dark titanium bezel & side hardware buttons
 * - Dynamic Island + iOS Status Bar (9:41, Signal, Wi-Fi, Battery)
 * - Home Indicator bar
 * - In-frame modal overlay host so sheets/dialogs never spill outside the phone
 * - SafeAreaInsetsContext override so all 100 screens clear Dynamic Island & Home bar
 */
export const IPhone17Frame: React.FC<IPhone17FrameProps> = ({
  currentRouteName = 'Splash01',
  children,
}) => {
  const { width: winW, height: winH } = useWindowDimensions();
  const [overlays, setOverlays] = useState<OverlayEntry[]>([]);

  const mountOverlay = useCallback((id: string, node: React.ReactNode) => {
    setOverlays((prev) => {
      const idx = prev.findIndex((o) => o.id === id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { id, node };
        return next;
      }
      return [...prev, { id, node }];
    });
  }, []);

  const unmountOverlay = useCallback((id: string) => {
    setOverlays((prev) => prev.filter((o) => o.id !== id));
  }, []);

  if (Platform.OS !== 'web') {
    return <View style={{ flex: 1 }}>{children}</View>;
  }

  const isDarkScreen = DARK_STATUS_ROUTES.has(currentRouteName);
  const chromeColor = isDarkScreen ? '#FFFFFF' : Colors.ink;

  // Proportionally scale the 426x898 iPhone 17 chassis so it always fits cleanly in the browser viewport
  const scale = Math.min(1, (winH - 28) / (OUTER_H + 16), (winW - 28) / (OUTER_W + 24));

  return (
    <InFrameOverlayContext.Provider value={{ mountOverlay, unmountOverlay }}>
      <View style={styles.stage}>
        <View
          style={{
            width: OUTER_W * scale,
            height: OUTER_H * scale,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <View
            style={[
              styles.deviceOuter,
              {
                width: OUTER_W,
                height: OUTER_H,
                transform: [{ scale }],
              },
            ]}
          >
            {/* Left Side Buttons: Action + Vol Up + Vol Down */}
            <View style={[styles.sideBtnLeft, { top: 138, height: 28 }]} />
            <View style={[styles.sideBtnLeft, { top: 192, height: 54 }]} />
            <View style={[styles.sideBtnLeft, { top: 260, height: 54 }]} />
            {/* Right Side Button: Power */}
            <View style={[styles.sideBtnRight, { top: 214, height: 82 }]} />

            {/* Inner Screen (402 x 874 exact Figma frame) */}
            <View style={styles.screenInner}>
              <SafeAreaInsetsContext.Provider value={{ top: 54, bottom: 26, left: 0, right: 0 }}>
                <View style={{ flex: 1 }}>{children}</View>
              </SafeAreaInsetsContext.Provider>

              {/* In-Frame Modal / Bottom Sheet Host */}
              {overlays.map((item) => (
                <View key={item.id} style={styles.overlaySlot}>
                  {item.node}
                </View>
              ))}

              {/* Top iOS Status Bar + Dynamic Island Overlay */}
              <View pointerEvents="none" style={styles.statusBar}>
                <Text style={[styles.timeText, { color: chromeColor }]}>9:41</Text>

                <View style={styles.dynamicIsland}>
                  <View style={styles.cameraRing}>
                    <View style={styles.cameraLens} />
                  </View>
                </View>

                <View style={styles.statusIcons}>
                  {/* Cellular Signal */}
                  <Svg width={18} height={12} viewBox="0 0 18 12" fill="none">
                    <Rect x="0" y="8" width="3" height="4" rx="1" fill={chromeColor} />
                    <Rect x="4.5" y="5.5" width="3" height="6.5" rx="1" fill={chromeColor} />
                    <Rect x="9" y="3" width="3" height="9" rx="1" fill={chromeColor} />
                    <Rect x="13.5" y="0" width="3" height="12" rx="1" fill={chromeColor} />
                  </Svg>

                  {/* Wi-Fi */}
                  <Svg width={16} height={12} viewBox="0 0 16 12" fill="none">
                    <Path
                      d="M8 9.6C8.66 9.6 9.2 10.14 9.2 10.8C9.2 11.46 8.66 12 8 12C7.34 12 6.8 11.46 6.8 10.8C6.8 10.14 7.34 9.6 8 9.6Z"
                      fill={chromeColor}
                    />
                    <Path
                      d="M4.6 7.5C6.48 5.8 9.52 5.8 11.4 7.5"
                      stroke={chromeColor}
                      strokeWidth={1.6}
                      strokeLinecap="round"
                    />
                    <Path
                      d="M2.1 4.9C5.36 2 10.64 2 13.9 4.9"
                      stroke={chromeColor}
                      strokeWidth={1.6}
                      strokeLinecap="round"
                    />
                  </Svg>

                  {/* Battery */}
                  <Svg width={26} height={13} viewBox="0 0 26 13" fill="none">
                    <Rect
                      x="0.75"
                      y="1"
                      width="21.5"
                      height="11"
                      rx="3.2"
                      stroke={chromeColor}
                      strokeOpacity={0.45}
                      strokeWidth={1.2}
                    />
                    <Rect x="2.5" y="2.75" width="18" height="7.5" rx="1.8" fill={chromeColor} />
                    <Path
                      d="M23.5 4.5V8.5C24.4 8.1 25 7.4 25 6.5C25 5.6 24.4 4.9 23.5 4.5Z"
                      fill={chromeColor}
                      fillOpacity={0.5}
                    />
                  </Svg>
                </View>
              </View>

              {/* Bottom Home Indicator Overlay */}
              <View pointerEvents="none" style={styles.homeIndicatorWrap}>
                <View style={[styles.homeIndicator, { backgroundColor: chromeColor }]} />
              </View>
            </View>
          </View>
        </View>
      </View>
    </InFrameOverlayContext.Provider>
  );
};

const styles = StyleSheet.create({
  stage: {
    flex: 1,
    backgroundColor: '#E5E3DC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deviceOuter: {
    backgroundColor: '#171F1C',
    borderRadius: 54,
    padding: BEZEL,
    borderWidth: 2,
    borderColor: '#35413C',
    shadowColor: '#081812',
    shadowOffset: { width: 0, height: 24 },
    shadowOpacity: 0.28,
    shadowRadius: 48,
    elevation: 18,
  },
  sideBtnLeft: {
    position: 'absolute',
    left: -5,
    width: 3,
    borderTopLeftRadius: 2,
    borderBottomLeftRadius: 2,
    backgroundColor: '#2E3A35',
  },
  sideBtnRight: {
    position: 'absolute',
    right: -5,
    width: 3,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
    backgroundColor: '#2E3A35',
  },
  screenInner: {
    flex: 1,
    backgroundColor: Colors.bg,
    borderRadius: 42,
    overflow: 'hidden',
    position: 'relative',
  },
  overlaySlot: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 50,
  },
  statusBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 54,
    paddingHorizontal: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 60,
  },
  timeText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    letterSpacing: -0.2,
    width: 56,
  },
  dynamicIsland: {
    width: 120,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#000000',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingRight: 11,
  },
  cameraRing: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#0F1518',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraLens: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1D3342',
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    width: 72,
    justifyContent: 'flex-end',
  },
  homeIndicatorWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 60,
  },
  homeIndicator: {
    width: 136,
    height: 5,
    borderRadius: 3,
    opacity: 0.85,
  },
});
