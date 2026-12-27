import { useFonts } from 'expo-font';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useSyncExternalStore } from 'react';
import {
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import {
  Manrope_500Medium,
  Manrope_700Bold,
  Manrope_800ExtraBold,
} from '@expo-google-fonts/manrope';

import { HardShadowButton } from '@/components/hard-shadow-button';
import { PhonePreviewFrame } from '@/components/phone-preview-frame';
import {
  colors,
  font,
  shadow,
  space,
  textStyles,
} from '@/constants/tokens';

const DESIGN_WIDTH = 393;
const DESIGN_HEIGHT = 852;
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function PreloginScreen() {
  const hasMounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const colorScheme = useColorScheme();
  const mode = hasMounted && colorScheme === 'dark' ? 'dark' : 'light';
  const theme = colors[mode];
  const [fontsLoaded, fontError] = useFonts({
    Manrope_500Medium,
    Manrope_700Bold,
    Manrope_800ExtraBold,
  });

  if (fontError) {
    throw fontError;
  }

  if (!hasMounted || !fontsLoaded) {
    return null;
  }

  const handleGetStarted = () => {
    router.push('/signin');
  };

  return (
    <PhonePreviewFrame
      designHeight={DESIGN_HEIGHT}
      designWidth={DESIGN_WIDTH}
      mode={mode}
      scaleCanvas>
      {({ scale, stageHeight, stageWidth }) => (
        <>
          {mode === 'light' && (
            <Image
              accessibilityIgnoresInvertColors
              contentFit="fill"
              source={require('@/assets/images/prelog/grid-background.png')}
              style={styles.background}
            />
          )}
          <View
            style={[
              styles.designCanvas,
              {
                left: (stageWidth - DESIGN_WIDTH) / 2,
                top: (stageHeight - DESIGN_HEIGHT) / 2,
                transform: [{ scale }],
              },
            ]}>
            <View pointerEvents="none" style={styles.blueCurveFrame}>
              <Image
                contentFit="fill"
                source={require('@/assets/images/prelog/blue-curve.svg')}
                style={styles.blueCurve}
              />
            </View>

            <Image
              contentFit="fill"
              source={require('@/assets/images/prelog/bottom-sky-peek.svg')}
              style={styles.bottomSkyPeek}
            />

            <View pointerEvents="none" style={styles.orangeArcFrame}>
              <Image
                contentFit="fill"
                source={require('@/assets/images/prelog/bottom-orange-arc.svg')}
                style={styles.bottomArc}
              />
            </View>
            <View pointerEvents="none" style={styles.redArcFrame}>
              <Image
                contentFit="fill"
                source={require('@/assets/images/prelog/bottom-red-arc.svg')}
                style={styles.bottomArc}
              />
            </View>

            <View pointerEvents="none" style={styles.lavenderMascotFrame}>
              <Image
                contentFit="fill"
                source={require('@/assets/images/prelog/top-lavender-mascot.svg')}
                style={styles.lavenderMascot}
              />
            </View>
            <Image
              contentFit="fill"
              source={require('@/assets/images/prelog/top-mint-mascot.svg')}
              style={styles.topMintMascot}
            />
            <View pointerEvents="none" style={styles.pinkMascotFrame}>
              <Image
                contentFit="fill"
                source={require('@/assets/images/prelog/top-pink-mascot.svg')}
                style={styles.pinkMascot}
              />
            </View>

            <View style={styles.brand}>
              <Image
                contentFit="fill"
                source={require('@/assets/images/prelog/logo-mark.svg')}
                style={styles.logoMark}
                tintColor={theme.text.brand}
              />
              <Text style={[styles.wordmark, { color: theme.text.brand }]}>Mantra</Text>
            </View>

            <Text numberOfLines={1} style={[styles.headline, styles.firstHeadline]}>
              <Text style={{ color: theme.primary.red }}>Teach</Text>
              <Text style={{ color: theme.text.primary }}> what you know.</Text>
            </Text>
            <Text numberOfLines={1} style={[styles.headline, styles.secondHeadline]}>
              <Text style={{ color: theme.primary.blue }}>Learn</Text>
              <Text style={{ color: theme.text.primary }}> what you love.</Text>
            </Text>
            <Image
              contentFit="fill"
              source={require('@/assets/images/prelog/headline-underline.svg')}
              style={styles.headlineUnderline}
            />

            <View style={styles.highlight}>
              <View
                pointerEvents="none"
                style={[
                  styles.highlightShadow,
                  { backgroundColor: theme.shadow.hard },
                ]}
              />
              <View
                style={[
                  styles.highlightForeground,
                  { backgroundColor: theme.accent.yellow },
                ]}>
                <Text style={styles.highlightText}>
                  <Text style={{ color: theme.primary.red }}>With</Text>
                  <Text style={{ color: theme.primary.blue }}> Mantra</Text>
                </Text>
              </View>
            </View>

            <View style={styles.ctaPosition}>
              <HardShadowButton
                height={56}
                label="Get started with us"
                mode={mode}
                onPress={handleGetStarted}
                width={279}
              />
            </View>

            <Image
              accessible
              accessibilityLabel="Smiley doodle"
              contentFit="fill"
              source={require('@/assets/images/prelog/smiley-doodle.svg')}
              style={styles.smileyDoodle}
              tintColor={mode === 'dark' ? theme.text.primary : undefined}
            />

            <Image
              contentFit="fill"
              source={require('@/assets/images/prelog/bottom-mint-mascot.svg')}
              style={styles.bottomMintMascot}
            />
            <Image
              contentFit="fill"
              source={require('@/assets/images/prelog/bottom-yellow-mascot.svg')}
              style={styles.bottomYellowMascot}
            />
            <Image
              contentFit="fill"
              source={require('@/assets/images/prelog/bottom-green-dome.svg')}
              style={styles.bottomGreenDome}
            />

          </View>
        </>
      )}
    </PhonePreviewFrame>
  );
}

const styles = StyleSheet.create({
  background: {
    bottom: space[0],
    left: space[0],
    position: 'absolute',
    right: space[0],
    top: space[0],
  },
  designCanvas: {
    height: DESIGN_HEIGHT,
    position: 'absolute',
    width: DESIGN_WIDTH,
  },
  blueCurveFrame: {
    alignItems: 'center',
    height: 261.024,
    justifyContent: 'center',
    left: -195,
    position: 'absolute',
    top: 100,
    width: 341.037,
  },
  blueCurve: {
    height: 197.617,
    transform: [{ rotate: '-13deg' }],
    width: 304.384,
  },
  bottomSkyPeek: {
    height: 86.637,
    left: 28,
    position: 'absolute',
    top: 826,
    width: 139,
  },
  orangeArcFrame: {
    alignItems: 'center',
    height: 330.168,
    justifyContent: 'center',
    left: 203.22,
    position: 'absolute',
    top: 680.93,
    width: 294.565,
  },
  redArcFrame: {
    alignItems: 'center',
    height: 330.168,
    justifyContent: 'center',
    left: 228,
    position: 'absolute',
    top: 634,
    width: 294.565,
  },
  bottomArc: {
    height: 180.034,
    transform: [{ rotate: '-120deg' }],
    width: 277.302,
  },
  lavenderMascotFrame: {
    alignItems: 'center',
    height: 167.022,
    justifyContent: 'center',
    left: 225,
    position: 'absolute',
    top: 22,
    width: 171.443,
  },
  lavenderMascot: {
    height: 134,
    transform: [{ rotate: '68deg' }],
    width: 126,
  },
  topMintMascot: {
    height: 181.961,
    left: 116,
    position: 'absolute',
    top: 147,
    width: 191.006,
  },
  pinkMascotFrame: {
    alignItems: 'center',
    height: 166.086,
    justifyContent: 'center',
    left: 272,
    position: 'absolute',
    top: 169,
    width: 167.237,
  },
  pinkMascot: {
    height: 130,
    transform: [{ rotate: '69deg' }],
    width: 128,
  },
  brand: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space[12],
    height: 42,
    left: space[10],
    position: 'absolute',
    top: space[40],
  },
  logoMark: {
    height: 30,
    width: 35,
  },
  wordmark: {
    ...textStyles.headingH1,
    fontFamily: 'Manrope_800ExtraBold',
    fontSize: font.size[32],
    fontWeight: font.weight.extrabold,
    lineHeight: font.lineHeight[32],
  },
  headline: {
    ...textStyles.headingH1,
    fontFamily: 'Manrope_800ExtraBold',
    fontSize: font.size[32],
    fontWeight: font.weight.extrabold,
    lineHeight: font.lineHeight[32],
    position: 'absolute',
    left: 15,
    width: 348,
  },
  firstHeadline: {
    top: 383,
  },
  secondHeadline: {
    top: 425,
  },
  headlineUnderline: {
    height: 4.29,
    left: 265,
    position: 'absolute',
    top: 419.1,
    width: 95.833,
  },
  highlight: {
    height: 31,
    left: space[10],
    position: 'absolute',
    top: 470,
    width: 128,
  },
  highlightShadow: {
    height: 27,
    left: shadow.hard.x,
    position: 'absolute',
    top: shadow.hard.y,
    width: 124,
  },
  highlightForeground: {
    alignItems: 'center',
    height: 27,
    justifyContent: 'center',
    position: 'absolute',
    width: 124,
  },
  highlightText: {
    ...textStyles.headingH4,
    fontFamily: 'Manrope_500Medium',
    fontSize: font.size[20],
    fontWeight: font.weight.medium,
    lineHeight: font.lineHeight[20],
  },
  ctaPosition: {
    left: 54,
    position: 'absolute',
    top: 553,
  },
  smileyDoodle: {
    height: 27.462,
    left: 346.78,
    position: 'absolute',
    top: 567.27,
    width: 32.439,
  },
  bottomMintMascot: {
    height: 142.243,
    left: -33,
    position: 'absolute',
    top: 737,
    width: 147.701,
  },
  bottomYellowMascot: {
    height: 179.8,
    left: 130,
    position: 'absolute',
    top: 723,
    width: 166,
  },
  bottomGreenDome: {
    height: 128,
    left: 240,
    position: 'absolute',
    top: 814,
    width: 149,
  },
});