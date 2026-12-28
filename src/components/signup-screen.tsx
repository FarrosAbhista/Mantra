import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useRef, useState, useSyncExternalStore } from 'react';
import {
  Platform,
  Pressable,
  Text,
  View,
  useColorScheme,
  type LayoutChangeEvent,
  type TextInputInstance,
} from 'react-native';

import { BrutalInput, BRUTAL_INPUT_HEIGHT } from '@/components/brutal-input';
import { GridBackground } from '@/components/grid-background';
import { HardShadowButton } from '@/components/hard-shadow-button';
import { MantraBrand } from '@/components/mantra-brand';
import { PhonePreviewFrame } from '@/components/phone-preview-frame';
import {
  BOTTOM_ART_HEIGHT,
  BUTTON_SHADOW,
  DESIGN_HEIGHT,
  DESIGN_WIDTH,
  FORM_MAX_WIDTH,
  styles,
} from '@/components/signup-screen.styles';
import { border, colors, font, space } from '@/constants/tokens';

type PasswordStrength = 'Weak' | 'Fair' | 'Good' | 'Strong';

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function getPasswordStrength(password: string): PasswordStrength | null {
  if (!password) {
    return null;
  }

  const variety = [
    /[a-z]/.test(password),
    /[A-Z]/.test(password),
    /\d/.test(password),
    /[^a-zA-Z0-9]/.test(password),
  ].filter(Boolean).length;

  if (password.length < 8 || variety < 2) {
    return 'Weak';
  }

  if (password.length >= 12 && variety >= 4) {
    return 'Strong';
  }

  return variety >= 3 ? 'Good' : 'Fair';
}

export function SignupScreen() {
  const hasMounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const colorScheme = useColorScheme();
  const mode = hasMounted && colorScheme === 'dark' ? 'dark' : 'light';
  const theme = colors[mode];
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [validationMessage, setValidationMessage] = useState<string | null>(
    null,
  );
  const [stableSize, setStableSize] = useState({ height: 0, width: 0 });
  const passwordInputRef = useRef<TextInputInstance>(null);

  if (!hasMounted) {
    return null;
  }

  const handleViewportLayout = (event: LayoutChangeEvent) => {
    if (Platform.OS === 'web') {
      return;
    }

    const { height, width } = event.nativeEvent.layout;
    setStableSize((prev) => {
      if (Math.abs(width - prev.width) > 1) {
        return { height, width };
      }

      return height > prev.height ? { height, width } : prev;
    });
  };

  const handleSignUp = () => {
    if (!email.trim()) {
      setValidationMessage('Enter your email.');
      return;
    }

    if (!email.includes('@')) {
      setValidationMessage('Enter a valid email address.');
      return;
    }

    if (!password.trim()) {
      setValidationMessage('Enter your password.');
      return;
    }

    setValidationMessage(null);
    router.push('/onboarding');
  };

  const handleHaveAccount = () => {
    router.replace('/signin');
  };

  const handleOpenTerms = () => {
    // TODO: open terms & privacy policy
  };

  const strength = getPasswordStrength(password);
  const strengthColor =
    strength === 'Weak'
      ? theme.status.danger
      : strength === 'Fair'
        ? theme.text.secondary
        : theme.status.success;

  return (
    <PhonePreviewFrame
      designHeight={DESIGN_HEIGHT}
      designWidth={DESIGN_WIDTH}
      mode={mode}>
      {({ stageHeight, stageWidth }) => {
        const formWidth = Math.min(FORM_MAX_WIDTH, stageWidth - space[20]);
        const buttonWidth =
          formWidth - space[6] - BUTTON_SHADOW.x * 2;
        const signUpButtonWidth = Math.round((buttonWidth * 149) / 305);
        const haveAccountButtonWidth = buttonWidth - signUpButtonWidth;
        const artScale = Math.min(stageWidth / DESIGN_WIDTH, 1);
        const hasMatchingStableSize =
          Platform.OS !== 'web' &&
          stableSize.height > 0 &&
          Math.abs(stageWidth - stableSize.width) <= 1;
        const layoutHeight = hasMatchingStableSize
          ? Math.max(stageHeight, stableSize.height)
          : stageHeight;
        const isCompactHeight = layoutHeight < 820;

        return (
          <View onLayout={handleViewportLayout} style={styles.viewport}>
            <GridBackground mode={mode} />

            <View
              pointerEvents="none"
              style={[styles.decorations, { height: layoutHeight }]}>
              <View style={styles.topMascotCluster}>
                <Image
                  contentFit="fill"
                  source={require('@/assets/images/signup/top-pink-mascot.svg')}
                  style={styles.topMascot}
                />
                <Image
                  contentFit="fill"
                  source={require('@/assets/images/signin/waving-hand.svg')}
                  style={styles.wavingHand}
                  tintColor={mode === 'dark' ? theme.text.primary : undefined}
                />
              </View>

              <View
                style={[
                  styles.bottomArtCanvas,
                  {
                    bottom: -(BOTTOM_ART_HEIGHT * (1 - artScale)) / 2,
                    left: (stageWidth - DESIGN_WIDTH) / 2,
                    transform: [{ scale: artScale }],
                  },
                ]}>
                <View style={styles.redArcFrame}>
                  <Image
                    contentFit="fill"
                    source={require('@/assets/images/signup/bottom-red-arc.svg')}
                    style={styles.redArc}
                  />
                </View>
                <View style={styles.blueArcFrame}>
                  <Image
                    contentFit="fill"
                    source={require('@/assets/images/signup/bottom-blue-arc.svg')}
                    style={styles.blueArc}
                  />
                </View>
                <View style={styles.yellowSquareFrame}>
                  <Image
                    contentFit="fill"
                    source={require('@/assets/images/signup/bottom-yellow-square.svg')}
                    style={styles.yellowSquare}
                  />
                </View>
                <View style={styles.lavenderMascotFrame}>
                  <Image
                    contentFit="fill"
                    source={require('@/assets/images/signup/bottom-lavender-mascot.svg')}
                    style={styles.lavenderMascot}
                  />
                </View>
                <View style={styles.pinkHeartFrame}>
                  <Image
                    contentFit="fill"
                    source={require('@/assets/images/signup/bottom-pink-heart-mascot.svg')}
                    style={styles.pinkHeartMascot}
                  />
                </View>
                <Image
                  contentFit="fill"
                  source={require('@/assets/images/signup/bottom-mint-trapezoid.svg')}
                  style={styles.mintTrapezoid}
                />
                <View style={styles.yellowBuckFrame}>
                  <Image
                    contentFit="fill"
                    source={require('@/assets/images/signup/bottom-yellow-buck-mascot.svg')}
                    style={styles.yellowBuckMascot}
                  />
                </View>
              </View>
            </View>

            <View style={styles.content}>
              <MantraBrand mode={mode} />

              <View style={styles.header}>
                <Text
                  adjustsFontSizeToFit
                  allowFontScaling={false}
                  minimumFontScale={0.85}
                  numberOfLines={1}
                  style={styles.headline}>
                  <Text style={{ color: theme.primary.red }}>Join us </Text>
                  <Text style={{ color: theme.primary.blue }}>TODAY!</Text>
                </Text>
                <Text
                  allowFontScaling={false}
                  style={[styles.subtitle, { color: theme.text.primary }]}>
                  Learn from peers. Teach what{'\n'}you know
                </Text>
              </View>

              <View
                style={[
                  styles.form,
                  {
                    gap: isCompactHeight ? space[16] : space[20],
                    marginTop: isCompactHeight
                      ? space[24]
                      : space[40] + space[4],
                    maxWidth: formWidth,
                  },
                ]}>
                <BrutalInput
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType="email-address"
                  label="enter your email"
                  mode={mode}
                  onChangeText={(value) => {
                    setEmail(value);
                    setValidationMessage(null);
                  }}
                  onSubmitEditing={() => passwordInputRef.current?.focus()}
                  placeholder="example@telkomuniversity.ac.id"
                  returnKeyType="next"
                  value={email}
                />

                <View style={styles.passwordGroup}>
                  <BrutalInput
                    ref={passwordInputRef}
                    autoCapitalize="none"
                    autoCorrect={false}
                    label="enter your password"
                    mode={mode}
                    onChangeText={(value) => {
                      setPassword(value);
                      setValidationMessage(null);
                    }}
                    onSubmitEditing={handleSignUp}
                    placeholder="enter your password here"
                    returnKeyType="done"
                    showPasswordToggle
                    value={password}
                  />

                  <View style={styles.passwordFooter}>
                    <View style={styles.validationSlot}>
                      {validationMessage !== null && (
                        <Text
                          accessibilityLiveRegion="polite"
                          adjustsFontSizeToFit
                          allowFontScaling={false}
                          minimumFontScale={0.75}
                          numberOfLines={1}
                          style={[
                            styles.validationMessage,
                            { color: theme.status.danger },
                          ]}>
                          {validationMessage}
                        </Text>
                      )}
                    </View>

                    <Text
                      adjustsFontSizeToFit
                      allowFontScaling={false}
                      minimumFontScale={0.85}
                      numberOfLines={1}
                      style={[
                        styles.passwordStrength,
                        { color: theme.text.secondary },
                      ]}>
                      Password Strength :
                      {strength !== null && (
                        <Text
                          style={[
                            styles.strengthLevel,
                            { color: strengthColor },
                          ]}>
                          {` ${strength}`}
                        </Text>
                      )}
                    </Text>
                  </View>
                </View>

                <View style={styles.buttonRow}>
                  <HardShadowButton
                    borderColor={theme.neutral.black}
                    borderWidth={border.bold}
                    fillColor={theme.primary.red}
                    fontFamily="Manrope_400Regular"
                    fontSize={font.size[16]}
                    height={BRUTAL_INPUT_HEIGHT}
                    label="SIGN UP"
                    lineHeight={font.lineHeight[16]}
                    mode={mode}
                    onPress={handleSignUp}
                    shadowColor={theme.shadow.hard}
                    shadowOffset={BUTTON_SHADOW}
                    textColor={colors.light.neutral.white}
                    width={signUpButtonWidth}
                  />
                  <HardShadowButton
                    borderColor={theme.neutral.black}
                    borderWidth={border.bold}
                    fillColor={theme.primary.blue}
                    fontFamily="Manrope_400Regular"
                    fontSize={font.size[16]}
                    height={BRUTAL_INPUT_HEIGHT}
                    label="I HAVE ACCOUNT"
                    lineHeight={font.lineHeight[16]}
                    mode={mode}
                    onPress={handleHaveAccount}
                    shadowColor={theme.shadow.hard}
                    shadowOffset={BUTTON_SHADOW}
                    textColor={colors.light.neutral.white}
                    width={haveAccountButtonWidth}
                  />
                </View>
              </View>

              <View
                style={[
                  styles.termsRow,
                  {
                    marginTop: isCompactHeight ? space[16] : space[20],
                    maxWidth: formWidth,
                  },
                ]}>
                <Text
                  allowFontScaling={false}
                  style={[
                    styles.termsText,
                    { color: theme.text.secondary },
                  ]}>
                  By continuing, you agree to our{' '}
                </Text>
                <Pressable
                  accessibilityRole="link"
                  onPress={handleOpenTerms}>
                  <Text
                    allowFontScaling={false}
                    style={[
                      styles.termsLinkText,
                      { color: theme.primary.blue },
                    ]}>
                    Terms & Privacy Policy.
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        );
      }}
    </PhonePreviewFrame>
  );
}
