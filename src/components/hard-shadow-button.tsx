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
          height: height + buttonShadow.y,
          width: width + buttonShadow.x,
        },
      ]}>
      <View
        pointerEvents="none"
        style={[
          styles.shadowLayer,
          {
            backgroundColor: shadowColor ?? theme.shadow.hard,
            height,
            left: buttonShadow.x,
            top: buttonShadow.y,
            width,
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
            height,
            width,
          },
          pressed && {
            transform: [
              { translateX: buttonShadow.x },
              { translateY: buttonShadow.y },
            ],
          },
        ]}>
        <Text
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
    position: 'absolute',
    left: 0,
    top: 0,
  },
  label: {
    ...textStyles.headingH2,
    fontFamily: 'Manrope_700Bold',
    fontSize: font.size[28],
    fontWeight: font.weight.bold,
    lineHeight: font.lineHeight[28],
    textAlign: 'center',
  },
  shadowLayer: {
    position: 'absolute',
  },
});
