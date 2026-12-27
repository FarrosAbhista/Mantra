import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import type { ThemeMode } from '@/constants/tokens';

type GridBackgroundProps = {
  mode: ThemeMode;
};

export function GridBackground({ mode }: GridBackgroundProps) {
  if (mode === 'dark') {
    return null;
  }

  return (
    <Image
      accessibilityIgnoresInvertColors
      contentFit="fill"
      source={require('@/assets/images/prelog/grid-background.png')}
      style={StyleSheet.absoluteFill}
    />
  );
}
