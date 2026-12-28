import { Image } from 'expo-image';
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import type { ReactNode } from 'react';

import type { OnboardingDraft } from '@/data/onboarding-mock';
import {
  border,
  colors,
  shadow,
  space,
  textStyles,
  type ThemeMode,
} from '@/constants/tokens';

type SkillCardProps = {
  draft: OnboardingDraft;
  mode: ThemeMode;
};

function CardText({
  children,
  color,
  style,
}: {
  children: ReactNode;
  color: string;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <Text
      allowFontScaling={false}
      style={[
        textStyles.label12,
        styles.text,
        { color },
        style,
      ]}>
      {children}
    </Text>
  );
}

function SkillTag({
  color,
  label,
  shadowColor,
  textColor,
}: {
  color: string;
  label: string;
  shadowColor: string;
  textColor: string;
}) {
  return (
    <View style={styles.tagShadowContainer}>
      <View
        pointerEvents="none"
        style={[
          styles.tagShadow,
          {
            backgroundColor: shadowColor,
            left: space[2],
            top: space[2],
          },
        ]}
      />
      <View
        style={[
          styles.tag,
          {
            backgroundColor: color,
            borderColor: colors.light.neutral.black,
          },
        ]}>
        <Text
          allowFontScaling={false}
          style={[styles.tagText, { color: textColor }]}>
          {label}
        </Text>
      </View>
    </View>
  );
}

export function SkillCard({ draft, mode }: SkillCardProps) {
  const theme = colors[mode];
  const campus = draft.campus || 'Telkom University';
  const profileName = draft.nickname || 'Abhista';

  return (
    <View style={styles.shadowContainer}>
      <View
        pointerEvents="none"
        style={[
          styles.shadowLayer,
          {
            backgroundColor: theme.shadow.hard,
            left: shadow.hard.x + space[2],
            top: shadow.hard.y + space[2],
          },
        ]}
      />
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.neutral.white,
            borderColor: theme.neutral.black,
          },
        ]}>
        <View style={styles.profileRow}>
          <View
            style={[
              styles.avatarFrame,
              {
                backgroundColor: theme.neutral.surface,
                borderColor: theme.neutral.black,
              },
            ]}>
            <Image
              contentFit="contain"
              source={require('@/assets/images/onboarding/completion-mascot.svg')}
              style={styles.avatar}
            />
          </View>
          <View style={styles.profileText}>
            <CardText color={theme.text.primary} style={styles.profileName}>
              {profileName}
            </CardText>
            <CardText color={theme.text.secondary} style={styles.meta}>
              {draft.major || 'Desain Produk'} • {campus}
            </CardText>
          </View>
        </View>

        <CardText color={theme.text.primary} style={styles.sectionLabel}>
          ↑ BISA NGAJARIN
        </CardText>
        <View style={styles.tags}>
          {draft.teachSkills.map((skill) => (
            <SkillTag
              color={theme.primary.blue}
              key={skill}
              label={`✓ ${skill}`}
              shadowColor={theme.shadow.hard}
              textColor={colors.light.neutral.white}
            />
          ))}
        </View>

        <CardText color={theme.text.primary} style={styles.sectionLabel}>
          ↓ MAU BELAJAR
        </CardText>
        <View style={styles.tags}>
          {draft.learnSkills.map((skill) => (
            <SkillTag
              color={theme.accent.mint}
              key={skill}
              label={`✓ ${skill}`}
              shadowColor={theme.shadow.hard}
              textColor={theme.neutral.black}
            />
          ))}
        </View>

        {draft.portfolioFile !== null && (
          <View
            style={[
              styles.portfolioRow,
              {
                backgroundColor: theme.accent.sky,
                borderColor: theme.neutral.black,
              },
            ]}>
            <CardText color={theme.neutral.black} style={styles.meta}>
              📄 {draft.portfolioFile}
            </CardText>
          </View>
        )}
        {draft.portfolioLinks.map(({ platform, url }) => (
          <View
            key={`${platform}:${url}`}
            style={[
              styles.portfolioRow,
              {
                backgroundColor: theme.accent.sky,
                borderColor: theme.neutral.black,
              },
            ]}>
            <CardText color={theme.neutral.black} style={styles.meta}>
              🔗 {platform}
            </CardText>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadowContainer: {
    paddingBottom: shadow.hard.y + space[2],
    paddingRight: shadow.hard.x + space[2],
    position: 'relative',
    width: '100%',
  },
  shadowLayer: {
    bottom: space[0],
    position: 'absolute',
    right: space[0],
  },
  tagShadowContainer: {
    paddingBottom: space[2],
    paddingRight: space[2],
    position: 'relative',
  },
  tagShadow: {
    bottom: space[0],
    position: 'absolute',
    right: space[0],
  },
  card: {
    borderWidth: border.bold,
    gap: space[12],
    padding: space[16],
    width: '100%',
  },
  profileRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space[12],
  },
  avatarFrame: {
    alignItems: 'center',
    borderWidth: border.bold,
    height: 64,
    justifyContent: 'center',
    width: 64,
  },
  avatar: {
    height: 58,
    width: 58,
  },
  profileText: {
    flex: 1,
    gap: space[2],
    minWidth: space[0],
  },
  profileName: {
    ...textStyles.headingH4,
    fontFamily: 'Manrope_800ExtraBold',
    fontWeight: undefined,
    includeFontPadding: false,
  },
  meta: {
    ...textStyles.captionTinyLight,
    fontFamily: 'Manrope_300Light',
    fontWeight: undefined,
    includeFontPadding: false,
  },
  sectionLabel: {
    ...textStyles.captionTinyMedium,
    fontFamily: 'Manrope_800ExtraBold',
    fontWeight: undefined,
    includeFontPadding: false,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space[8],
  },
  tag: {
    borderWidth: border.bold,
    paddingHorizontal: space[12],
    paddingVertical: space[8],
  },
  tagText: {
    ...textStyles.label12,
    fontFamily: 'Manrope_800ExtraBold',
    fontWeight: undefined,
    includeFontPadding: false,
  },
  portfolioRow: {
    borderWidth: border.bold,
    paddingHorizontal: space[10],
    paddingVertical: space[8],
  },
  text: {
    fontFamily: 'Manrope_400Regular',
    fontWeight: undefined,
    includeFontPadding: false,
  },
});
