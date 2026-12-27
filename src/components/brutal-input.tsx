import { SymbolView } from 'expo-symbols';
import { Image } from 'expo-image';
import { forwardRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
} from 'react-native';

import {
  border,
  colors,
  font,
  radius,
  space,
  textStyles,
  type ThemeMode,
} from '@/constants/tokens';

export const BRUTAL_INPUT_HEIGHT = 43;

type BrutalInputProps = Pick<
  TextInputProps,
  | 'autoCapitalize'
  | 'autoCorrect'
  | 'keyboardType'
  | 'onChangeText'
  | 'onSubmitEditing'
  | 'placeholder'
  | 'returnKeyType'
  | 'value'
> & {
  label: string;
  mode: ThemeMode;
  showPasswordToggle?: boolean;
};

export const BrutalInput = forwardRef<TextInputInstance, BrutalInputProps>(
  function BrutalInput(
    {
      autoCapitalize,
      autoCorrect,
      keyboardType,
      label,
      mode,
      onChangeText,
      onSubmitEditing,
      placeholder,
      returnKeyType,
      showPasswordToggle = false,
      value,
    },
    ref,
  ) {
    const theme = colors[mode];
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    return (
      <View style={styles.container}>
        <Text style={[styles.label, { color: theme.text.primary }]}>{label}</Text>
        <View style={styles.frame}>
          <View
            pointerEvents="none"
            style={[
              styles.shadow,
              { backgroundColor: theme.shadow.hard },
            ]}
          />
          <View
            style={[
              styles.surface,
              showPasswordToggle && styles.passwordSurface,
              {
                backgroundColor: theme.neutral.white,
                borderColor: theme.neutral.black,
              },
            ]}>
            <TextInput
              ref={ref}
              autoCapitalize={autoCapitalize}
              autoCorrect={autoCorrect}
              keyboardType={keyboardType}
              onChangeText={onChangeText}
              onSubmitEditing={onSubmitEditing}
              placeholder={placeholder}
              placeholderTextColor={theme.neutral.gray300}
              returnKeyType={returnKeyType}
              secureTextEntry={
                showPasswordToggle ? !isPasswordVisible : undefined
              }
              style={[
                styles.input,
                {
                  color: theme.text.primary,
                  fontFamily: 'Manrope_400Regular',
                },
              ]}
              value={value}
            />
            {showPasswordToggle && (
              <Pressable
                accessibilityLabel={
                  isPasswordVisible ? 'Hide password' : 'Show password'
                }
                accessibilityRole="button"
                onPress={() => setIsPasswordVisible((visible) => !visible)}
                style={styles.passwordToggle}>
                {isPasswordVisible ? (
                  <SymbolView
                    name={{
                      android: 'visibility',
                      ios: 'eye',
                      web: 'visibility',
                    }}
                    size={font.size[20]}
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
            )}
          </View>
        </View>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    gap: space[10],
    width: '100%',
  },
  label: {
    ...textStyles.headingH4,
    fontFamily: 'Manrope_500Medium',
  },
  frame: {
    height: BRUTAL_INPUT_HEIGHT + space[6],
    position: 'relative',
    width: '100%',
  },
  shadow: {
    bottom: space[0],
    left: space[2],
    position: 'absolute',
    right: space[0],
    top: space[2],
  },
  surface: {
    alignItems: 'center',
    borderRadius: radius.none,
    borderWidth: border.bold,
    flexDirection: 'row',
    height: BRUTAL_INPUT_HEIGHT,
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
});
