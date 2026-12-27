import { Image } from 'expo-image';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, font, space, textStyles, type ThemeMode } from '@/constants/tokens';

type MantraBrandProps = {
  mode: ThemeMode;
  style?: StyleProp<ViewStyle>;
};

export function MantraBrand({ mode, style }: MantraBrandProps) {
  const theme = colors[mode];

  return (
    <View style={[styles.container, style]}>
      <Image
        contentFit="fill"
        source={require('@/assets/images/prelog/logo-mark.svg')}
        style={styles.logoMark}
        tintColor={theme.text.brand}
      />
      <Text style={[styles.wordmark, { color: theme.text.brand }]}>Mantra</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
});
