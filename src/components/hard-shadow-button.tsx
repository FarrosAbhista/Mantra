import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type TextStyle,
} from 'react-native';

import {
  colors,
  font,
  radius,
  shadow,
  space,
  textStyles,
  type ThemeMode,
} from '@/constants/tokens';

type HardShadowButtonProps = {
  borderColor?: string;
  borderWidth?: number;
  fillColor?: string;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: TextStyle['fontWeight'];
  height: number;
  label: string;
  lineHeight?: number;
  mode: ThemeMode;
  onPress: () => void;
  shadowColor?: string;
  shadowOffset?: { x: number; y: number };
  textColor?: string;
  width: number;
};

export function HardShadowButton({
  borderColor,
  borderWidth = space[0],
  fillColor,
  fontFamily,
  fontSize,
  fontWeight,
  height,
  label,
  lineHeight,
  mode,
  onPress,
  shadowColor,
  shadowOffset,
  textColor,
  width,
}: HardShadowButtonProps) {
  const theme = colors[mode];
  const buttonShadow = shadowOffset ?? shadow.hard;

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: buttonShadow.y,
          paddingRight: buttonShadow.x,
          width: width + buttonShadow.x,
        },
      ]}>
      <View
        pointerEvents="none"
        style={[
          styles.shadowLayer,
          {
            backgroundColor: shadowColor ?? theme.shadow.hard,
            left: buttonShadow.x,
            top: buttonShadow.y,
          },
        ]}
      />
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={({ pressed }) => [
          styles.foreground,
          {
            backgroundColor: fillColor ?? theme.accent.yellow,
            borderColor: borderColor ?? theme.neutral.black,
            borderWidth,
            minHeight: height,
          },
          pressed && {
            transform: [
              { translateX: buttonShadow.x },
              { translateY: buttonShadow.y },
            ],
          },
        ]}>
        <Text
          adjustsFontSizeToFit
          allowFontScaling={false}
          minimumFontScale={0.7}
          numberOfLines={1}
          style={[
            styles.label,
            {
              color: textColor ?? theme.neutral.black,
              fontFamily: fontFamily ?? styles.label.fontFamily,
              fontSize: fontSize ?? styles.label.fontSize,
              fontWeight: fontWeight ?? styles.label.fontWeight,
              lineHeight: lineHeight ?? styles.label.lineHeight,
            },
          ]}>
          {label}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  foreground: {
    alignItems: 'center',
    borderRadius: radius.none,
    justifyContent: 'center',
    paddingHorizontal: space[10],
    width: '100%',
  },
  label: {
    ...textStyles.headingH2,
    fontFamily: 'Manrope_700Bold',
    fontSize: font.size[28],
    fontWeight: font.weight.bold,
    includeFontPadding: false,
    lineHeight: font.lineHeight[28],
    textAlign: 'center',
    textAlignVertical: 'center',
    width: '100%',
  },
  shadowLayer: {
    bottom: 0,
    position: 'absolute',
    right: 0,
  },
});