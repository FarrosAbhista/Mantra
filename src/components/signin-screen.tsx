import { useFonts } from 'expo-font';
import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { useRef, useState, useSyncExternalStore } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
  type TextInputInstance,
} from 'react-native';
import {
  Manrope_300Light,
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_700Bold,
  Manrope_800ExtraBold,
} from '@expo-google-fonts/manrope';

import { HardShadowButton } from '@/components/hard-shadow-button';
import { PhonePreviewFrame } from '@/components/phone-preview-frame';
import {
  border,
  colors,
  font,
  radius,
  space,
  textStyles,
} from '@/constants/tokens';

const DESIGN_WIDTH = 393;
const DESIGN_HEIGHT = 852;
const FORM_MAX_WIDTH = 350;
const FIELD_HEIGHT = 43;
const BUTTON_SHADOW = { x: space[2], y: space[2] };
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function SigninScreen() {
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
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [validationMessage, setValidationMessage] = useState<string | null>(
    null,
  );
  const passwordInputRef = useRef<TextInputInstance>(null);
  const [fontsLoaded, fontError] = useFonts({
    Manrope_300Light,
    Manrope_400Regular,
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

  const handleSignIn = () => {
    if (!email.trim()) {
      setValidationMessage('Enter your college email.');
      return;
    }

    if (!email.includes('@')) {
      setValidationMessage('Enter a valid college email.');
      return;
    }

    if (!password.trim()) {
      setValidationMessage('Enter your password.');
      return;
    }

    setValidationMessage(null);
    // TODO: submit sign-in / navigate to home
  };

  const handleForgotPassword = () => {
    // TODO: navigate to forgot-password
  };

  const handleSignUp = () => {
    // TODO: navigate to sign-up
  };

  return (
    <PhonePreviewFrame
      designHeight={DESIGN_HEIGHT}
      designWidth={DESIGN_WIDTH}
      mode={mode}>
      {({ stageHeight, stageWidth }) => {
        const formWidth = Math.min(
          FORM_MAX_WIDTH,
          stageWidth - space[20],
        );
        const buttonWidth =
          formWidth - space[6] - BUTTON_SHADOW.x * 2;
        const signInButtonWidth = Math.round((buttonWidth * 143) / 338);
        const signUpButtonWidth = buttonWidth - signInButtonWidth;
        const decorationBottom = (top: number, height: number) =>
          stageHeight -
          top -
          height -
          Math.max(0, stageHeight - DESIGN_HEIGHT);

        return (
          <View style={styles.viewport}>
            {mode === 'light' && (
              <Image
                accessibilityIgnoresInvertColors
                contentFit="fill"
                source={require('@/assets/images/prelog/grid-background.png')}
                style={styles.background}
              />
            )}

            <View pointerEvents="none" style={styles.decorations}>
              <View style={styles.topMascotCluster}>
                <Image
                  contentFit="fill"
                  source={require('@/assets/images/signin/top-mascot.svg')}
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
                  styles.yellowArcFrame,
                  { bottom: decorationBottom(599.93, 330.168) },
                ]}>
                <Image
                  contentFit="fill"
                  source={require('@/assets/images/signin/bottom-arc-one.svg')}
                  style={styles.yellowArc}
                />
              </View>
              <View
                style={[
                  styles.blueArcFrame,
                  { bottom: decorationBottom(593, 283.416) },
                ]}>
                <Image
                  contentFit="fill"
                  source={require('@/assets/images/signin/bottom-arc-two.svg')}
                  style={styles.blueArc}
                />
              </View>
              <View
                style={[
                  styles.yellowMascotFrame,
                  { bottom: decorationBottom(633, 226.927) },
                ]}>
                <Image
                  contentFit="fill"
                  source={require('@/assets/images/signin/bottom-yellow-square.svg')}
                  style={styles.yellowMascot}
                />
              </View>
              <View
                style={[
                  styles.lavenderMascotFrame,
                  { bottom: decorationBottom(761, 132.84) },
                ]}>
                <Image
                  contentFit="fill"
                  source={require('@/assets/images/signin/bottom-lavender-mascot.svg')}
                  style={styles.lavenderMascot}
                />
              </View>
              <View
                style={[
                  styles.pinkMascotFrame,
                  { bottom: decorationBottom(752, 134.628) },
                ]}>
                <Image
                  contentFit="fill"
                  source={require('@/assets/images/signin/bottom-pink-mascot.svg')}
                  style={styles.pinkMascot}
                />
              </View>
              <View
                style={[
                  styles.mintHeartFrame,
                  { bottom: decorationBottom(700, 263.799) },
                ]}>
                <Image
                  contentFit="fill"
                  source={require('@/assets/images/signin/bottom-mint-heart.svg')}
                  style={styles.mintHeart}
                />
              </View>
              <Image
                contentFit="fill"
                source={require('@/assets/images/signin/bottom-mint-trapezoid.svg')}
                style={[
                  styles.mintTrapezoid,
                  { bottom: decorationBottom(742, 138.991) },
                ]}
              />
            </View>

            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={styles.keyboardAvoidingView}>
              <ScrollView
                contentContainerStyle={[
                  styles.scrollContent,
                  { minHeight: stageHeight },
                ]}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                style={styles.scrollView}>
                <View style={styles.content}>
                  <View style={styles.brand}>
                    <Image
                      contentFit="fill"
                      source={require('@/assets/images/signin/brand-mark.svg')}
                      style={styles.logoMark}
                      tintColor={theme.text.brand}
                    />
                    <Text style={[styles.wordmark, { color: theme.text.brand }]}>
                      Mantra
                    </Text>
                  </View>

                  <View style={styles.header}>
                    <Text style={styles.headline}>
                      <Text style={{ color: theme.primary.red }}>Welcome</Text>
                      <Text style={{ color: theme.primary.blue }}> back!</Text>
                    </Text>
                    <Text style={[styles.subtitle, { color: theme.text.primary }]}>
                      Learn from peers. Teach what{'\n'}you know
                    </Text>
                  </View>

                  <View style={[styles.form, { maxWidth: formWidth }]}>
                    <View style={styles.fieldGroup}>
                      <Text
                        style={[styles.fieldLabel, { color: theme.text.primary }]}>
                        enter your college email
                      </Text>
                      <View style={styles.inputFrame}>
                        <View
                          pointerEvents="none"
                          style={[
                            styles.inputShadow,
                            { backgroundColor: theme.shadow.hard },
                          ]}
                        />
                        <View
                          style={[
                            styles.inputSurface,
                            {
                              backgroundColor: theme.neutral.white,
                              borderColor: theme.neutral.black,
                            },
                          ]}>
                          <TextInput
                            autoCapitalize="none"
                            autoCorrect={false}
                            keyboardType="email-address"
                            onChangeText={(value) => {
                              setEmail(value);
                              setValidationMessage(null);
                            }}
                            onSubmitEditing={() => passwordInputRef.current?.focus()}
                            placeholder="example@telkomuniversity.ac.id"
                            placeholderTextColor={theme.neutral.gray300}
                            returnKeyType="next"
                            style={[
                              styles.input,
                              {
                                color: theme.text.primary,
                                fontFamily: 'Manrope_400Regular',
                              },
                            ]}
                            value={email}
                          />
                        </View>
                      </View>
                    </View>

                    <View style={styles.passwordGroup}>
                      <View style={styles.fieldGroup}>
                        <Text
                          style={[
                            styles.fieldLabel,
                            { color: theme.text.primary },
                          ]}>
                          enter your password
                        </Text>
                        <View style={styles.inputFrame}>
                          <View
                            pointerEvents="none"
                            style={[
                              styles.inputShadow,
                              { backgroundColor: theme.shadow.hard },
                            ]}
                          />
                          <View
                            style={[
                              styles.inputSurface,
                              styles.passwordSurface,
                              {
                                backgroundColor: theme.neutral.white,
                                borderColor: theme.neutral.black,
                              },
                            ]}>
                            <TextInput
                              ref={passwordInputRef}
                              autoCapitalize="none"
                              autoCorrect={false}
                              onChangeText={(value) => {
                                setPassword(value);
                                setValidationMessage(null);
                              }}
                              onSubmitEditing={handleSignIn}
                              placeholder="enter your password here"
                              placeholderTextColor={theme.neutral.gray300}
                              returnKeyType="done"
                              secureTextEntry={!isPasswordVisible}
                              style={[
                                styles.input,
                                {
                                  color: theme.text.primary,
                                  fontFamily: 'Manrope_400Regular',
                                },
                              ]}
                              value={password}
                            />
                            <Pressable
                              accessibilityLabel={
                                isPasswordVisible ? 'Hide password' : 'Show password'
                              }
                              accessibilityRole="button"
                              onPress={() =>
                                setIsPasswordVisible((visible) => !visible)
                              }
                              style={styles.passwordToggle}>
                              {isPasswordVisible ? (
                                <SymbolView
                                  name={{
                                    android: 'visibility',
                                    ios: 'eye',
                                    web: 'visibility',
                                  }}
                                  size={20}
                                  tintColor={theme.text.secondary}
                                />
                              ) : (
                                <Image
                                  contentFit="fill"
                                  source={require('@/assets/images/signin/eye-slash.svg')}
                                  style={styles.eyeSlash}
                                  tintColor={theme.text.secondary}
                                />
                              )}
                            </Pressable>
                          </View>
                        </View>
                      </View>

                      <Pressable
                        accessibilityRole="link"
                        onPress={handleForgotPassword}
                        style={styles.forgotPassword}>
                        <Text style={[styles.forgotPasswordText, { color: theme.primary.blue }]}>
                          forgot password?
                        </Text>
                      </Pressable>
                    </View>

                    {validationMessage !== null && (
                      <Text
                        accessibilityLiveRegion="polite"
                        style={[
                          styles.validationMessage,
                          { color: theme.status.danger },
                        ]}>
                        {validationMessage}
                      </Text>
                    )}

                    <View style={styles.buttonRow}>
                      <HardShadowButton
                        borderColor={theme.neutral.black}
                        borderWidth={border.bold}
                        fillColor={theme.primary.red}
                        fontFamily="Manrope_400Regular"
                        fontSize={font.size[16]}
                        fontWeight={font.weight.regular}
                        height={FIELD_HEIGHT}
                        label="SIGN IN"
                        lineHeight={font.lineHeight[16]}
                        mode={mode}
                        onPress={handleSignIn}
                        shadowColor={theme.shadow.hard}
                        shadowOffset={BUTTON_SHADOW}
                        textColor={colors.light.neutral.white}
                        width={signInButtonWidth}
                      />
                      <HardShadowButton
                        borderColor={theme.neutral.black}
                        borderWidth={border.bold}
                        fillColor={theme.primary.blue}
                        fontFamily="Manrope_400Regular"
                        fontSize={font.size[16]}
                        fontWeight={font.weight.regular}
                        height={FIELD_HEIGHT}
                        label="DONT HAVE ACCOUNT"
                        lineHeight={font.lineHeight[16]}
                        mode={mode}
                        onPress={handleSignUp}
                        shadowColor={theme.shadow.hard}
                        shadowOffset={BUTTON_SHADOW}
                        textColor={colors.light.neutral.white}
                        width={signUpButtonWidth}
                      />
                    </View>
                  </View>
                </View>
              </ScrollView>
            </KeyboardAvoidingView>
          </View>
        );
      }}
    </PhonePreviewFrame>
  );
}

const styles = StyleSheet.create({
  viewport: {
    flex: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  background: {
    ...StyleSheet.absoluteFill,
  },
  decorations: {
    ...StyleSheet.absoluteFill,
  },
  topMascotCluster: {
    height: 166.086,
    position: 'absolute',
    right: -42.236,
    top: 90,
    width: 187.236,
  },
  topMascot: {
    height: 138,
    left: 35.618,
    position: 'absolute',
    top: 14.043,
    transform: [{ rotate: '69deg' }],
    width: 136,
  },
  wavingHand: {
    height: 41.488,
    left: 2, // geser deketin ke arah maskot kuning
    position: 'absolute',
    top: 80,
    width: 40.802,
    transform: [{ scaleX: -1 }, { rotate: '20deg' }], // flip horizontal biar jari ngadep kiri
  },
  yellowArcFrame: {
    alignItems: 'center',
    height: 330.168,
    justifyContent: 'center',
    left: 208,
    position: 'absolute',
    width: 294.565,
  },
  yellowArc: {
    height: 180.034,
    transform: [{ rotate: '-120deg' }],
    width: 277.302,
  },
  blueArcFrame: {
    alignItems: 'center',
    height: 283.416,
    justifyContent: 'center',
    left: 295,
    position: 'absolute',
    width: 189.602,
  },
  blueArc: {
    height: 180.034,
    transform: [{ rotate: '-92deg' }],
    width: 277.302,
  },
  yellowMascotFrame: {
    alignItems: 'center',
    height: 226.927,
    justifyContent: 'center',
    left: 49,
    position: 'absolute',
    width: 225.133,
  },
  yellowMascot: {
    height: 170.105,
    transform: [{ rotate: '27deg' }],
    width: 166,
  },
  lavenderMascotFrame: {
    alignItems: 'center',
    height: 132.84,
    justifyContent: 'center',
    left: 281,
    position: 'absolute',
    width: 140.411,
  },
  lavenderMascot: {
    height: 134,
    transform: [{ rotate: '93deg' }],
    width: 126,
  },
  pinkMascotFrame: {
    alignItems: 'center',
    height: 134.628,
    justifyContent: 'center',
    left: 71,
    position: 'absolute',
    width: 136.521,
  },
  pinkMascot: {
    height: 130,
    transform: [{ rotate: '93deg' }],
    width: 128,
  },
  mintHeartFrame: {
    alignItems: 'center',
    height: 263.799,
    justifyContent: 'center',
    left: -103,
    position: 'absolute',
    width: 263.575,
  },
  mintHeart: {
    height: 181.961,
    transform: [{ rotate: '46deg' }],
    width: 191.006,
  },
  mintTrapezoid: {
    height: 138.991,
    left: 169,
    position: 'absolute',
    width: 144,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flexGrow: 1,
    paddingBottom: space[32],
    paddingHorizontal: space[10],
    paddingTop: space[40],
  },
  brand: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space[12],
    height: font.lineHeight[32],
  },
  logoMark: {
    height: 30,
    width: 35,
  },
  wordmark: {
    ...textStyles.headingH1,
    fontFamily: 'Manrope_800ExtraBold',
  },
  header: {
    gap: space[6],
    marginTop: space[32] + space[6],
    width: 239,
  },
  headline: {
    ...textStyles.headingH1,
    fontFamily: 'Manrope_800ExtraBold',
  },
  subtitle: {
    ...textStyles.body1,
    fontFamily: 'Manrope_400Regular',
  },
  form: {
    alignSelf: 'flex-start',
    gap: space[20],
    marginTop: space[40] + space[4],
    width: '100%',
  },
  fieldGroup: {
    gap: space[10],
  },
  fieldLabel: {
    ...textStyles.headingH4,
    fontFamily: 'Manrope_500Medium',
  },
  inputFrame: {
    height: FIELD_HEIGHT + space[6],
    position: 'relative',
    width: '100%',
  },
  inputShadow: {
    bottom: space[0],
    left: space[2],
    position: 'absolute',
    right: space[0],
    top: space[2],
  },
  inputSurface: {
    alignItems: 'center',
    borderRadius: radius.none,
    borderWidth: border.bold,
    flexDirection: 'row',
    height: FIELD_HEIGHT,
    left: space[0],
    paddingHorizontal: space[10],
    position: 'absolute',
    right: space[2],
    top: space[0],
  },
  passwordSurface: {
    paddingRight: space[16],
  },
  input: {
    ...textStyles.body1,
    flex: 1,
    height: '100%',
    padding: space[0],
  },
  passwordGroup: {
    gap: space[6],
  },
  passwordToggle: {
    alignItems: 'center',
    height: font.size[20],
    justifyContent: 'center',
    marginLeft: space[8],
    width: font.size[20],
  },
  eyeSlash: {
    height: font.size[20],
    width: font.size[20],
  },
  forgotPassword: {
    alignSelf: 'flex-end',
  },
  forgotPasswordText: {
    ...textStyles.body2,
    fontFamily: 'Manrope_300Light',
    textAlign: 'right',
  },
  validationMessage: {
    ...textStyles.body2,
    fontFamily: 'Manrope_300Light',
  },
  buttonRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: space[6],
  },
});
