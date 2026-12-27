import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useSyncExternalStore } from 'react';
import { Text, View, useColorScheme } from 'react-native';

import { GridBackground } from '@/components/grid-background';
import { HardShadowButton } from '@/components/hard-shadow-button';
import { MantraBrand } from '@/components/mantra-brand';
import { PhonePreviewFrame } from '@/components/phone-preview-frame';
import { styles, DESIGN_HEIGHT, DESIGN_WIDTH } from '@/components/prelogin-screen.styles';
import { colors } from '@/constants/tokens';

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
      {({ scale, stageHeight, stageWidth }) => (
        <>
          <GridBackground mode={mode} />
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

            <MantraBrand mode={mode} style={styles.brand} />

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