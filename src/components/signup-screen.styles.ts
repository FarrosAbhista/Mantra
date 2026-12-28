import { StyleSheet } from 'react-native';

import { space, textStyles } from '@/constants/tokens';

export const DESIGN_WIDTH = 393;
export const DESIGN_HEIGHT = 852;
export const BOTTOM_ART_TOP = 569;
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
    left: space[0],
    overflow: 'hidden',
    position: 'absolute',
    right: space[0],
    top: space[0],
  },
  topMascotCluster: {
    height: 141,
    left: 254,
    position: 'absolute',
    top: 93,
    width: 168,
  },
  topMascot: {
    height: 138,
    left: 31,
    position: 'absolute',
    top: space[0],
    transform: [{ rotate: '93deg' }],
    width: 136,
  },
  wavingHand: {
    height: 38,
    left: 4, // makin gede = makin ke kanan (mepet ke maskot)
    position: 'absolute',
    top: 24, // makin gede = makin turun (sebelumnya 18)
    transform: [{ scaleX: -1 }, { rotate: '-5deg' }], // atur arah & puteran
    width: 38,
  },
  bottomArtCanvas: {
    height: BOTTOM_ART_HEIGHT,
    position: 'absolute',
    width: DESIGN_WIDTH,
  },
  redArcFrame: {
    alignItems: 'center',
    height: 319.364,
    justifyContent: 'center',
    left: 229.83,
    position: 'absolute',
    top: 634.33 - BOTTOM_ART_TOP +24,
    width: 256.914,
  },
  redArc: {
    height: 180.034,
    transform: [{ rotate: '-108deg' }],
    width: 277.302,
  },
  blueArcFrame: {
    alignItems: 'center',
    height: 327.407,
    justifyContent: 'center',
    left: 227,
    position: 'absolute',
    top: 569 - BOTTOM_ART_TOP + 24,
    width: 280.359,
  },
  blueArc: {
    height: 180.034,
    transform: [{ rotate: '-115deg' }],
    width: 277.302,
  },
  yellowSquareFrame: {
    alignItems: 'center',
    height: 226.927,
    justifyContent: 'center',
    left: -70,
    position: 'absolute',
    top: 618 - BOTTOM_ART_TOP,
    width: 225.133,
  },
  yellowSquare: {
    height: 170.105,
    transform: [{ rotate: '27deg' }],
    width: 166,
  },
  lavenderMascotFrame: {
    alignItems: 'center',
    height: 132.84,
    justifyContent: 'center',
    left: -29,
    position: 'absolute',
    top: 748 - BOTTOM_ART_TOP,
    width: 140.411,
  },
  lavenderMascot: {
    height: 134,
    transform: [{ rotate: '93deg' }],
    width: 126,
  },
  pinkHeartFrame: {
    alignItems: 'center',
    height: 263.799,
    justifyContent: 'center',
    left: 207,
    position: 'absolute',
    top: 682 - BOTTOM_ART_TOP,
    width: 263.575,
  },
  pinkHeartMascot: {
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
  yellowBuckFrame: {
    alignItems: 'center',
    height: 166.086,
    justifyContent: 'center',
    left: 56,
    position: 'absolute',
    top: 718 - BOTTOM_ART_TOP,
    width: 167.237,
  },
  yellowBuckMascot: {
    height: 130,
    transform: [{ rotate: '69deg' }],
    width: 128,
  },
  content: {
    paddingBottom: space[32],
    paddingHorizontal: space[10],
    paddingTop: space[40],
    position: 'relative',
    zIndex: 1,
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
    minWidth: space[0],
  },
  validationMessage: {
    ...textStyles.body2,
    fontFamily: 'Manrope_300Light',
    fontWeight: undefined,
    includeFontPadding: false,
  },
  passwordStrength: {
    ...textStyles.body2,
    flexShrink: 0,
    fontFamily: 'Manrope_300Light',
    fontWeight: undefined,
    includeFontPadding: false,
    textAlign: 'right',
  },
  strengthLevel: {
    includeFontPadding: false,
    fontFamily: 'Manrope_700Bold',
    fontWeight: undefined,
  },
  buttonRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: space[6],
  },
  termsRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  termsText: {
    ...textStyles.body2,
    fontFamily: 'Manrope_300Light',
    fontWeight: undefined,
    includeFontPadding: false,
  },
  termsLinkText: {
    ...textStyles.body2,
    fontFamily: 'Manrope_300Light',
    fontWeight: undefined,
    includeFontPadding: false,
  },
});
