import { StyleSheet } from 'react-native';

import { space, textStyles } from '@/constants/tokens';

export const DESIGN_WIDTH = 393;
export const DESIGN_HEIGHT = 852;
export const BOTTOM_ART_TOP = 592;
export const BOTTOM_ART_HEIGHT = DESIGN_HEIGHT - BOTTOM_ART_TOP;
export const FORM_MAX_WIDTH = 350;
export const BUTTON_SHADOW = { x: space[2], y: space[2] };

export const styles = StyleSheet.create({
  viewport: {
    flex: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  decorations: {
    ...StyleSheet.absoluteFill,
  },
  bottomArtCanvas: {
    height: BOTTOM_ART_HEIGHT,
    position: 'absolute',
    width: DESIGN_WIDTH,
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
    left: 2,
    position: 'absolute',
    top: 80,
    transform: [{ scaleX: -1 }, { rotate: '20deg' }],
    width: 40.802,
  },
  yellowArcFrame: {
    alignItems: 'center',
    height: 330.168,
    justifyContent: 'center',
    left: 208,
    position: 'absolute',
    top: 599.93 - BOTTOM_ART_TOP,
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
    top: 593 - BOTTOM_ART_TOP,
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
    top: 633 - BOTTOM_ART_TOP,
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
    top: 761 - BOTTOM_ART_TOP,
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
    top: 752 - BOTTOM_ART_TOP,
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
    top: 700 - BOTTOM_ART_TOP,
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
    top: 742 - BOTTOM_ART_TOP,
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
  header: {
    gap: space[6],
    marginTop: space[32] + space[6],
    width: 239,
  },
  headline: {
    ...textStyles.headingH1,
    fontFamily: 'Manrope_800ExtraBold',
    fontWeight: undefined,
    includeFontPadding: false,
  },
  subtitle: {
    ...textStyles.body1,
    fontFamily: 'Manrope_400Regular',
    fontWeight: undefined,
    includeFontPadding: false,
  },
  form: {
    alignSelf: 'flex-start',
    gap: space[20],
    marginTop: space[40] + space[4],
    width: '100%',
  },
  passwordGroup: {
    gap: space[6],
  },
  passwordFooter: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space[8],
    justifyContent: 'space-between',
    minHeight: textStyles.body2.lineHeight,
  },
  validationSlot: {
    flex: 1,
  },
  forgotPassword: {
    flexShrink: 0,
  },
  forgotPasswordText: {
    ...textStyles.body2,
    fontFamily: 'Manrope_300Light',
    fontWeight: undefined,
    includeFontPadding: false,
    textAlign: 'right',
  },
  validationMessage: {
    ...textStyles.body2,
    fontFamily: 'Manrope_300Light',
    fontWeight: undefined,
    includeFontPadding: false,
  },
  buttonRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: space[6],
  },
});