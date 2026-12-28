import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useSyncExternalStore } from 'react';
import { Text, View, useColorScheme } from 'react-native';

import { GridBackground } from '@/components/grid-background';
import { HardShadowButton } from '@/components/hard-shadow-button';
import { MantraBrand } from '@/components/mantra-brand';
import { PhonePreviewFrame } from '@/components/phone-preview-frame';
import {
  BOTTOM_GROUP_HEIGHT,
  DESIGN_HEIGHT,
  DESIGN_WIDTH,
  MIDDLE_GROUP_HEIGHT,
  MIDDLE_GROUP_TOP,
  TOP_GROUP_HEIGHT,
  styles,
} from '@/components/prelogin-screen.styles';
import { colors, font } from '@/constants/tokens';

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

  if (!hasMounted) {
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
      {({ scale, stageHeight, stageWidth }) => {
        const horizontalOffset = (stageWidth - DESIGN_WIDTH) / 2;
        const middleCenterRatio =
          (MIDDLE_GROUP_TOP + MIDDLE_GROUP_HEIGHT / 2) / DESIGN_HEIGHT;

        return (
          <View style={styles.viewport}>
            <GridBackground mode={mode} />

            <View
              style={[
                styles.topGroup,
                {
                  left: horizontalOffset,
                  top: -(TOP_GROUP_HEIGHT * (1 - scale)) / 2,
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

              <MantraBrand mode={mode} style={styles.brand} />
            </View>

            <View
              style={[
                styles.middleGroup,
                {
                  left: horizontalOffset,
                  top: stageHeight * middleCenterRatio - MIDDLE_GROUP_HEIGHT / 2,
                  transform: [{ scale }],
                },
              ]}>
              <Text
                allowFontScaling={false}
                numberOfLines={1}
                style={[styles.headline, styles.firstHeadline]}>
                <Text style={{ color: theme.primary.red }}>Teach</Text>
                <Text style={{ color: theme.text.primary }}> what you know.</Text>
              </Text>
              <Text
                allowFontScaling={false}
                numberOfLines={1}
                style={[styles.headline, styles.secondHeadline]}>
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
                  <Text allowFontScaling={false} style={styles.highlightText}>
                    <Text style={{ color: colors.light.primary.red }}>With</Text>
                    <Text style={{ color: colors.light.primary.blue }}>
                      {' '}
                      Mantra
                    </Text>
                  </Text>
                </View>
              </View>

              <View style={styles.ctaPosition}>
                <HardShadowButton
                  fontSize={font.size[24]}
                  height={56}
                  label="Get started with us"
                  lineHeight={font.lineHeight[24]}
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
            </View>

            <View
              pointerEvents="none"
              style={[
                styles.bottomGroup,
                {
                  bottom: -(BOTTOM_GROUP_HEIGHT * (1 - scale)) / 2,
                  left: horizontalOffset,
                  transform: [{ scale }],
                },
              ]}>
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
          </View>
        );
      }}
    </PhonePreviewFrame>
  );
}