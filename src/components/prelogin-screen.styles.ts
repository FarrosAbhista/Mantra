import { StyleSheet } from 'react-native';

import { font, shadow, space, textStyles } from '@/constants/tokens';

export const DESIGN_WIDTH = 393;
export const DESIGN_HEIGHT = 852;
export const TOP_GROUP_HEIGHT = 365;
export const MIDDLE_GROUP_TOP = 383;
export const MIDDLE_GROUP_HEIGHT = 230;
export const BOTTOM_GROUP_TOP = 632;
export const BOTTOM_GROUP_HEIGHT = 220;

export const styles = StyleSheet.create({
  viewport: {
    flex: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  topGroup: {
    height: TOP_GROUP_HEIGHT,
    position: 'absolute',
    width: DESIGN_WIDTH,
  },
  middleGroup: {
    height: MIDDLE_GROUP_HEIGHT,
    position: 'absolute',
    width: DESIGN_WIDTH,
  },
  bottomGroup: {
    height: BOTTOM_GROUP_HEIGHT,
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
    top: 826 - BOTTOM_GROUP_TOP,
    width: 139,
  },
  orangeArcFrame: {
    alignItems: 'center',
    height: 330.168,
    justifyContent: 'center',
    left: 203.22,
    position: 'absolute',
    top: 680.93 - BOTTOM_GROUP_TOP,
    width: 294.565,
  },
  redArcFrame: {
    alignItems: 'center',
    height: 330.168,
    justifyContent: 'center',
    left: 228,
    position: 'absolute',
    top: 634 - BOTTOM_GROUP_TOP,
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
    left: space[10],
    position: 'absolute',
    top: space[40],
  },
  headline: {
    ...textStyles.headingH1,
    fontFamily: 'Manrope_800ExtraBold',
    fontSize: font.size[32],
    fontWeight: undefined,
    includeFontPadding: false,
    left: 15,
    lineHeight: font.lineHeight[32],
    position: 'absolute',
    right: 15,
  },
  firstHeadline: {
    top: 383 - MIDDLE_GROUP_TOP,
  },
  secondHeadline: {
    top: 425 - MIDDLE_GROUP_TOP,
  },
  headlineUnderline: {
    height: 4.29,
    left: 265,
    position: 'absolute',
    top: 419.1 - MIDDLE_GROUP_TOP,
    width: 95.833,
  },
  highlight: {
    height: 31,
    left: space[10],
    position: 'absolute',
    top: 470 - MIDDLE_GROUP_TOP,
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
    fontWeight: undefined,
    includeFontPadding: false,
    lineHeight: font.lineHeight[20],
  },
  ctaPosition: {
    left: 54,
    position: 'absolute',
    top: 553 - MIDDLE_GROUP_TOP,
  },
  smileyDoodle: {
    height: 27.462,
    left: 346.78,
    position: 'absolute',
    top: 567.27 - MIDDLE_GROUP_TOP,
    width: 32.439,
  },
  bottomMintMascot: {
    height: 142.243,
    left: -33,
    position: 'absolute',
    top: 737 - BOTTOM_GROUP_TOP,
    width: 147.701,
  },
  bottomYellowMascot: {
    height: 179.8,
    left: 130,
    position: 'absolute',
    top: 723 - BOTTOM_GROUP_TOP,
    width: 166,
  },
  bottomGreenDome: {
    height: 128,
    left: 240,
    position: 'absolute',
    top: 814 - BOTTOM_GROUP_TOP,
    width: 149,
  },
});