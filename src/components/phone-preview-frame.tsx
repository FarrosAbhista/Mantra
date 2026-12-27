import type { ReactNode } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  border,
  colors,
  font,
  radius,
  space,
  type ThemeMode,
} from '@/constants/tokens';

const BEZEL_THICKNESS = space[10];

export type PhonePreviewFrameMetrics = {
  scale: number;
  stageHeight: number;
  stageWidth: number;
};

type PhonePreviewFrameProps = {
  children: (metrics: PhonePreviewFrameMetrics) => ReactNode;
  designHeight: number;
  designWidth: number;
  mode: ThemeMode;
  scaleCanvas?: boolean;
};

export function PhonePreviewFrame({
  children,
  designHeight,
  designWidth,
  mode,
  scaleCanvas = false,
}: PhonePreviewFrameProps) {
  const insets = useSafeAreaInsets();
  const { height, width } = useWindowDimensions();
  const theme = colors[mode];
  const safeWidth = width - insets.left - insets.right;
  const safeHeight = height - insets.top - insets.bottom;
  const isWebDesktop = Platform.OS === 'web' && safeWidth > 600;
  const framePadding = isWebDesktop ? space[24] : space[0];
  const bezelSize = isWebDesktop ? BEZEL_THICKNESS : space[0];
  const availableWidth = safeWidth - framePadding * 2 - bezelSize * 2;
  const availableHeight = safeHeight - framePadding * 2 - bezelSize * 2;
  const scale = Math.min(
    availableWidth / designWidth,
    availableHeight / designHeight,
    1,
  );
  const stageWidth = scaleCanvas
    ? designWidth * scale
    : Math.min(designWidth, availableWidth);
  const stageHeight = scaleCanvas
    ? designHeight * scale
    : Math.min(designHeight, availableHeight);
  const canvasScale = scaleCanvas ? scale : 1;
  const screenRadius = isWebDesktop ? 34 * canvasScale : radius.none;

  return (
    <View
      style={[
        styles.screen,
        {
          backgroundColor: isWebDesktop
            ? mode === 'dark'
              ? theme.neutral.white
              : theme.text.muted
            : theme.neutral.surface,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
          paddingTop: insets.top,
        },
      ]}>
      <View
        style={
          isWebDesktop
            ? [
                styles.phoneBezel,
                {
                  backgroundColor: theme.neutral.black,
                  borderColor: theme.neutral.gray300,
                  borderRadius: screenRadius + bezelSize,
                },
              ]
            : undefined
        }>
        {isWebDesktop && (
          <>
            <View
              pointerEvents="none"
              style={[
                styles.sideButtonLeft,
                {
                  backgroundColor: theme.neutral.gray300,
                  height: 24 * canvasScale,
                  top: 112 * canvasScale,
                },
              ]}
            />
            <View
              pointerEvents="none"
              style={[
                styles.sideButtonLeft,
                {
                  backgroundColor: theme.neutral.gray300,
                  height: 46 * canvasScale,
                  top: 152 * canvasScale,
                },
              ]}
            />
            <View
              pointerEvents="none"
              style={[
                styles.sideButtonLeft,
                {
                  backgroundColor: theme.neutral.gray300,
                  height: 46 * canvasScale,
                  top: 208 * canvasScale,
                },
              ]}
            />
            <View
              pointerEvents="none"
              style={[
                styles.sideButtonRight,
                {
                  backgroundColor: theme.neutral.gray300,
                  height: 68 * canvasScale,
                  top: 170 * canvasScale,
                },
              ]}
            />
          </>
        )}

        <View
          style={[
            styles.stageViewport,
            {
              backgroundColor: theme.neutral.surface,
              borderRadius: screenRadius,
              height: stageHeight,
              width: stageWidth,
            },
          ]}>
          {children({ scale, stageHeight, stageWidth })}

          {isWebDesktop && (
            <View pointerEvents="none" style={styles.phoneOverlay}>
              <View
                style={[
                  styles.phoneOverlayCanvas,
                  scaleCanvas
                    ? {
                        height: designHeight,
                        left: (stageWidth - designWidth) / 2,
                        top: (stageHeight - designHeight) / 2,
                        transform: [{ scale }],
                        width: designWidth,
                      }
                    : StyleSheet.absoluteFill,
                ]}>
                <View style={styles.statusBar}>
                  <Text style={[styles.statusTime, { color: theme.text.primary }]}>
                    9:41
                  </Text>
                  <View style={styles.statusIcons}>
                    <View style={styles.signalBars}>
                      <View
                        style={[
                          styles.signalBar,
                          styles.signalBar1,
                          { backgroundColor: theme.text.primary },
                        ]}
                      />
                      <View
                        style={[
                          styles.signalBar,
                          styles.signalBar2,
                          { backgroundColor: theme.text.primary },
                        ]}
                      />
                      <View
                        style={[
                          styles.signalBar,
                          styles.signalBar3,
                          { backgroundColor: theme.text.primary },
                        ]}
                      />
                      <View
                        style={[
                          styles.signalBar,
                          styles.signalBar4,
                          { backgroundColor: theme.text.primary },
                        ]}
                      />
                    </View>
                    <View style={styles.batteryWrap}>
                      <View
                        style={[
                          styles.batteryBody,
                          { borderColor: theme.text.primary },
                        ]}>
                        <View
                          style={[
                            styles.batteryLevel,
                            { backgroundColor: theme.text.primary },
                          ]}
                        />
                      </View>
                      <View
                        style={[
                          styles.batteryCap,
                          { backgroundColor: theme.text.primary },
                        ]}
                      />
                    </View>
                  </View>
                </View>

                <View
                  style={[
                    styles.dynamicIsland,
                    {
                      backgroundColor: theme.neutral.black,
                      borderColor:
                        mode === 'dark' ? theme.text.muted : theme.neutral.black,
                    },
                  ]}>
                  <View
                    style={[
                      styles.cameraLens,
                      {
                        backgroundColor:
                          mode === 'dark' ? theme.text.muted : theme.text.brand,
                      },
                    ]}
                  />
                </View>

                <View
                  style={[
                    styles.homeIndicator,
                    { backgroundColor: theme.text.primary },
                  ]}
                />
              </View>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  phoneBezel: {
    borderWidth: border.bold,
    padding: BEZEL_THICKNESS,
    position: 'relative',
  },
  sideButtonLeft: {
    borderBottomLeftRadius: radius.full,
    borderTopLeftRadius: radius.full,
    left: -(border.bold + 3),
    position: 'absolute',
    width: 4,
  },
  sideButtonRight: {
    borderBottomRightRadius: radius.full,
    borderTopRightRadius: radius.full,
    position: 'absolute',
    right: -(border.bold + 3),
    width: 4,
  },
  stageViewport: {
    overflow: 'hidden',
    position: 'relative',
  },
  phoneOverlay: {
    ...StyleSheet.absoluteFill,
  },
  phoneOverlayCanvas: {
    position: 'absolute',
  },
  statusBar: {
    alignItems: 'center',
    flexDirection: 'row',
    height: 24,
    justifyContent: 'space-between',
    left: space[0],
    paddingHorizontal: space[24],
    position: 'absolute',
    right: space[0],
    top: 12,
  },
  statusTime: {
    fontFamily: 'Manrope_700Bold',
    fontSize: font.size[12],
    fontWeight: font.weight.bold,
    lineHeight: font.lineHeight[12],
  },
  statusIcons: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space[6],
  },
  signalBars: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: space[2],
    height: 10,
  },
  signalBar: {
    borderRadius: 1,
    width: 3,
  },
  signalBar1: {
    height: 4,
  },
  signalBar2: {
    height: 6,
  },
  signalBar3: {
    height: 8,
  },
  signalBar4: {
    height: 10,
  },
  batteryWrap: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  batteryBody: {
    borderRadius: 3,
    borderWidth: border.thin,
    height: 12,
    justifyContent: 'center',
    padding: space[2],
    width: 22,
  },
  batteryLevel: {
    borderRadius: 1,
    flex: 1,
    width: '80%',
  },
  batteryCap: {
    borderBottomRightRadius: 1,
    borderTopRightRadius: 1,
    height: 4,
    marginLeft: 1,
    width: 2,
  },
  dynamicIsland: {
    alignItems: 'flex-end',
    alignSelf: 'center',
    borderRadius: radius.full,
    borderWidth: border.thin,
    height: 28,
    justifyContent: 'center',
    paddingRight: space[8],
    position: 'absolute',
    top: space[10],
    width: 104,
  },
  cameraLens: {
    borderRadius: radius.full,
    height: 10,
    width: 10,
  },
  homeIndicator: {
    alignSelf: 'center',
    borderRadius: radius.full,
    bottom: space[8],
    height: 5,
    opacity: 0.45,
    position: 'absolute',
    width: 134,
  },
});
