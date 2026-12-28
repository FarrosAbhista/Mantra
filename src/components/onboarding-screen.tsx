import { Image } from 'expo-image';
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  useColorScheme,
  type ScrollViewInstance,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GridBackground } from '@/components/grid-background';
import { HardShadowButton } from '@/components/hard-shadow-button';
import { PhonePreviewFrame } from '@/components/phone-preview-frame';
import {
  DESIGN_HEIGHT,
  DESIGN_WIDTH,
  styles,
} from '@/components/onboarding-screen.styles';
import { SkillCard } from '@/components/skill-card';
import {
  campusSuggestions,
  initialOnboardingDraft,
  learnSkills,
  mockMatchCounts,
  partnerGoalOptions,
  quickPortfolioPlatforms,
  teachSkillCategories,
  type ChatStep,
  type OnboardingDraft,
  type OnboardingStep,
  type PartnerGoal,
  type PortfolioTab,
  type SkillLevel,
  type SchoolType,
} from '@/data/onboarding-mock';
import {
  border,
  colors,
  font,
  shadow,
  space,
  textStyles,
  type ThemeMode,
} from '@/constants/tokens';

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const headerAvatars: Record<ChatStep, number> = {
  1: require('@/assets/images/onboarding/header-step-1.svg'),
  2: require('@/assets/images/onboarding/header-step-2.svg'),
  3: require('@/assets/images/onboarding/header-step-3.svg'),
  4: require('@/assets/images/onboarding/header-step-4.svg'),
};

const headerAvatarTransforms: Record<ChatStep, ViewStyle['transform']> = {
  1: [{ rotate: '90deg' }, { scaleY: -1 }],
  2: [{ rotate: '65deg' }],
  3: [{ rotate: '180deg' }, { scaleY: -1 }],
  4: [{ rotate: '90deg' }],
};

const botAvatars: Record<ChatStep, number> = {
  1: require('@/assets/images/onboarding/bot-step-1.svg'),
  2: require('@/assets/images/onboarding/bot-step-2-a.svg'),
  3: require('@/assets/images/onboarding/bot-step-3.svg'),
  4: require('@/assets/images/onboarding/bot-step-4.svg'),
};

const welcomeStars = [
  require('@/assets/images/onboarding/welcome-star-1.svg'),
  require('@/assets/images/onboarding/welcome-star-2.svg'),
  require('@/assets/images/onboarding/welcome-star-3.svg'),
];

const welcomeStarStyleList = [
  styles.welcomeStar1,
  styles.welcomeStar2,
  styles.welcomeStar3,
];

const completionStars = [
  require('@/assets/images/onboarding/completion-star-1.svg'),
  require('@/assets/images/onboarding/completion-star-2.svg'),
  require('@/assets/images/onboarding/completion-star-3.svg'),
  require('@/assets/images/onboarding/completion-star-4.svg'),
  require('@/assets/images/onboarding/completion-star-5.svg'),
  require('@/assets/images/onboarding/completion-star-6.svg'),
  require('@/assets/images/onboarding/completion-star-7.svg'),
];

const completionStarStyles = [
  styles.completionStarOne,
  styles.completionStarTwo,
  styles.completionStarThree,
  styles.completionStarFour,
  styles.completionStarFive,
  styles.completionStarSix,
  styles.completionStarSeven,
];

const formatSkillList = (skills: string[]) =>
  skills.length < 2
    ? skills.join('')
    : `${skills.slice(0, -1).join(', ')} & ${skills[skills.length - 1]}`;

type AppTextProps = {
  children: ReactNode;
  numberOfLines?: number;
  style?: StyleProp<TextStyle>;
};

function AppText({ children, numberOfLines, style }: AppTextProps) {
  return (
    <Text
      allowFontScaling={false}
      numberOfLines={numberOfLines}
      style={[stylesText.base, style]}>
      {children}
    </Text>
  );
}

const stylesText = {
  base: {
    fontFamily: 'Manrope_400Regular',
    fontWeight: undefined,
    includeFontPadding: false,
  } satisfies TextStyle,
};

type OnboardingScreenProps = {
  initialStep?: OnboardingStep;
};

export function OnboardingScreen({
  initialStep = 0,
}: OnboardingScreenProps) {
  const hasMounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const colorScheme = useColorScheme();
  const mode = hasMounted && colorScheme === 'dark' ? 'dark' : 'light';
  const theme = colors[mode];
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState<OnboardingStep>(initialStep);
  const [draft, setDraft] = useState<OnboardingDraft>(initialOnboardingDraft);
  const [nicknameInput, setNicknameInput] = useState('');
  const [campusQuery, setCampusQuery] = useState('telkom');
  const [teachSkillInput, setTeachSkillInput] = useState('');
  const [teachPhase, setTeachPhase] = useState<'skills' | 'levels'>('skills');
  const [teachSkillsForLevels, setTeachSkillsForLevels] = useState<string[]>([]);
  const [teachLevelIndex, setTeachLevelIndex] = useState(0);
  const [learnSkillInput, setLearnSkillInput] = useState('');
  const [learnPhase, setLearnPhase] = useState<'skills' | 'goal'>('skills');
  const [learnSkillsForGoal, setLearnSkillsForGoal] = useState<string[]>([]);
  const [portfolioInput, setPortfolioInput] = useState('');
  const [portfolioPrefix, setPortfolioPrefix] = useState('');
  const [portfolioPlatform, setPortfolioPlatform] = useState<string | null>(null);
  const [portfolioTab, setPortfolioTab] = useState<PortfolioTab>('File');
  const scrollRef = useRef<ScrollViewInstance | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [
    step,
    draft.nicknameSubmitted,
    draft.campus,
    draft.teachSkills.length,
    draft.learnSkills.length,
    draft.portfolioFile,
    draft.portfolioLinks.length,
  ]);

  if (!hasMounted) {
    return null;
  }

  const setDraftField = <K extends keyof OnboardingDraft>(
    key: K,
    value: OnboardingDraft[K],
  ) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const goBack = () => {
    setStep((current) => (current <= 1 ? 0 : ((current - 1) as OnboardingStep)));
  };

  const handleNicknameSubmit = () => {
    const nickname = nicknameInput.trim();
    if (!nickname) {
      return;
    }

    setDraft((current) => ({
      ...current,
      nickname,
      nicknameSubmitted: true,
    }));
    setNicknameInput('');
  };

  const handleCampusContinue = () => {
    const query = campusQuery.trim();
    const matchingCampus = campusSuggestions.filter((campus) =>
      `${campus.name} ${campus.city}`
        .toLocaleLowerCase()
        .includes(query.toLocaleLowerCase()),
    );
    const campus =
      draft.campus?.toLocaleLowerCase() === query.toLocaleLowerCase()
        ? draft.campus
        : matchingCampus.length === 1
          ? matchingCampus[0].name
          : query;
    if (!campus) {
      return;
    }

    setDraft((current) => ({ ...current, campus }));
    setStep(2);
  };

  const handleStepOneSend = () => {
    if (!draft.nicknameSubmitted) {
      handleNicknameSubmit();
      return;
    }

    handleCampusContinue();
  };

  const addSkill = (skill: string, key: 'teachSkills' | 'learnSkills') => {
    const value = skill.trim();
    if (!value) {
      return;
    }

    setDraft((current) => {
      const currentSkills = current[key];
      if (currentSkills.some((item) => item.toLocaleLowerCase() === value.toLocaleLowerCase())) {
        return current;
      }

      const customKey =
        key === 'teachSkills' ? 'customTeachSkills' : 'customLearnSkills';
      const customSkills = current[customKey];
      const presetSkills =
        key === 'teachSkills'
          ? teachSkillCategories.flatMap((category) => category.skills)
          : learnSkills;
      const isPresetSkill = presetSkills.some(
        (item) => item.toLocaleLowerCase() === value.toLocaleLowerCase(),
      );

      return {
        ...current,
        [key]: [...currentSkills, value],
        [customKey]:
          isPresetSkill ||
          customSkills.some(
            (item) => item.toLocaleLowerCase() === value.toLocaleLowerCase(),
          )
            ? customSkills
            : [...customSkills, value],
      };
    });

    if (key === 'teachSkills') {
      setTeachSkillInput('');
    } else {
      setLearnSkillInput('');
    }
  };

  const toggleSkill = (skill: string, key: 'teachSkills' | 'learnSkills') => {
    setDraft((current) => {
      const currentSkills = current[key];
      const nextSkills = currentSkills.includes(skill)
        ? currentSkills.filter((item) => item !== skill)
        : [...currentSkills, skill];

      return { ...current, [key]: nextSkills };
    });
  };

  const updateSchoolType = (schoolType: SchoolType) => {
    setDraftField('schoolType', schoolType);
  };

  const updateSkillLevel = (skill: string, level: SkillLevel) => {
    setDraft((current) => ({
      ...current,
      skillLevels: { ...current.skillLevels, [skill]: level },
    }));
  };

  const handleTeachSkillsConfirm = () => {
    if (draft.teachSkills.length === 0) {
      return;
    }

    setTeachSkillsForLevels([...draft.teachSkills]);
    setTeachLevelIndex(0);
    setTeachPhase('levels');
  };

  const handleLevelSelect = (skill: string, level: SkillLevel) => {
    updateSkillLevel(skill, level);
    const nextIndex = teachLevelIndex + 1;
    if (nextIndex === teachSkillsForLevels.length) {
      setStep(3);
    } else {
      setTeachLevelIndex(nextIndex);
    }
  };

  const handleLearnSkillsConfirm = () => {
    if (draft.learnSkills.length === 0) {
      return;
    }

    setLearnSkillsForGoal([...draft.learnSkills]);
    setLearnPhase('goal');
  };

  const handleGoalConfirm = () => {
    setStep(4);
  };

  const addPortfolioLink = (platform: string, url: string) => {
    const normalizedUrl = url.trim();
    if (!normalizedUrl) {
      return;
    }

    setDraft((current) => {
      const existing = current.portfolioLinks.filter(
        (link) => link.platform !== platform,
      );
      return {
        ...current,
        portfolioLinks: [...existing, { platform, url: normalizedUrl }],
      };
    });
    setPortfolioInput('');
    setPortfolioPrefix('');
  };

  const handlePortfolioPlatformSelect = (platform: string, url: string) => {
    setPortfolioPlatform(platform);
    if (!portfolioInput.trim()) {
      const prefix = `${url.split('/').slice(0, 3).join('/')}/`;
      setPortfolioInput(prefix);
      setPortfolioPrefix(prefix);
    }
  };

  const handlePortfolioContinue = () => {
    const value = portfolioInput.trim();
    if (value && value !== portfolioPrefix.trim()) {
      const platform = portfolioPlatform ?? quickPortfolioPlatforms.find((item) =>
        value.toLocaleLowerCase().includes(item.platform.toLocaleLowerCase()),
      )?.platform ?? 'Link';
      addPortfolioLink(platform, value);
    }
    setStep(5);
  };

  return (
    <PhonePreviewFrame
      designHeight={DESIGN_HEIGHT}
      designWidth={DESIGN_WIDTH}
      mode={mode}>
      {({ stageHeight, stageWidth }) => (
        <View
          style={[
            styles.viewport,
            {
              backgroundColor:
                step === 5 ? theme.accent.yellow : theme.neutral.surface,
              height: stageHeight,
              width: stageWidth,
            },
          ]}>
          {step === 0 && (
            <WelcomeScreen
              mode={mode}
              onManual={() => {
                // TODO: open the manual onboarding form.
                setStep(1);
              }}
              onStart={() => setStep(1)}
              stageWidth={stageWidth}
            />
          )}

          {step > 0 && step < 5 && (
            <ChatStepScreen
              campusQuery={campusQuery}
              draft={draft}
              insets={insets}
              learnPhase={learnPhase}
              learnSkillsForGoal={learnSkillsForGoal}
              learnSkillInput={learnSkillInput}
              mode={mode}
              onAddLearnSkill={() => addSkill(learnSkillInput, 'learnSkills')}
              onAddPortfolioFile={() =>
                setDraftField('portfolioFile', 'Portofolio_UIUX.pdf')
              }
              onClearPortfolioFile={() => setDraftField('portfolioFile', null)}
              onSelectPortfolioPlatform={handlePortfolioPlatformSelect}
              onAddTeachSkill={() => addSkill(teachSkillInput, 'teachSkills')}
              onCampusQueryChange={setCampusQuery}
              onCampusSelect={(campus) => setDraftField('campus', campus)}
              onChangeLearnSkillInput={setLearnSkillInput}
              onChangeNicknameInput={setNicknameInput}
              onChangePortfolioInput={setPortfolioInput}
              onChangeTeachSkillInput={setTeachSkillInput}
              onContinue={handlePortfolioContinue}
              onGoalConfirm={handleGoalConfirm}
              onGoalChange={(partnerGoal) => setDraftField('partnerGoal', partnerGoal)}
              onLearnSkillsConfirm={handleLearnSkillsConfirm}
              onLevelChange={handleLevelSelect}
              onNicknameSubmit={handleStepOneSend}
              onPortfolioSend={handlePortfolioContinue}
              onSchoolTypeChange={updateSchoolType}
              onStepBack={goBack}
              onTabChange={setPortfolioTab}
              onTeachSkillsConfirm={handleTeachSkillsConfirm}
              onToggleLearnSkill={(skill) => toggleSkill(skill, 'learnSkills')}
              onToggleTeachSkill={(skill) => toggleSkill(skill, 'teachSkills')}
              portfolioInput={portfolioInput}
              portfolioPrefix={portfolioPrefix}
              portfolioPlatform={portfolioPlatform}
              portfolioTab={portfolioTab}
              scrollRef={scrollRef}
              step={step as ChatStep}
              teachLevelIndex={teachLevelIndex}
              teachPhase={teachPhase}
              teachSkillsForLevels={teachSkillsForLevels}
              teachSkillInput={teachSkillInput}
              nicknameInput={nicknameInput}
            />
          )}

          {step === 5 && (
            <CompletionScreen
              draft={draft}
              mode={mode}
              onEditProfile={() => setStep(1)}
              onStartSwipe={() => {
                // TODO: navigate to swipe/home.
              }}
              stageHeight={stageHeight}
            />
          )}
        </View>
      )}
    </PhonePreviewFrame>
  );
}

function WelcomeScreen({
  mode,
  onManual,
  onStart,
  stageWidth,
}: {
  mode: ThemeMode;
  onManual: () => void;
  onStart: () => void;
  stageWidth: number;
}) {
  const theme = colors[mode];
  const buttonWidth = Math.max(
    stageWidth - space[40] * 2 - shadow.hard.x,
    space[64],
  );

  return (
    <View
      style={[
        styles.screen,
        { backgroundColor: theme.neutral.surface },
      ]}>
      <GridBackground mode={mode} />
      <ScrollView
        contentContainerStyle={styles.welcomeScroll}
        showsVerticalScrollIndicator={false}>
        <View style={styles.welcomeContent}>
          <View style={styles.welcomeArt}>
            {welcomeStars.map((source, index) => (
              <Image
                contentFit="contain"
                key={index}
                source={source}
                style={welcomeStarStyleList[index]}
              />
            ))}
            <Image
              contentFit="contain"
              source={require('@/assets/images/onboarding/welcome-mascot.svg')}
              style={styles.welcomeMascot}
            />
          </View>

          <View style={styles.introCardWrap}>
            <View
              pointerEvents="none"
              style={[
                styles.introShadow,
                { backgroundColor: theme.shadow.hard },
              ]}
            />
            <View
              style={[
                styles.introCard,
                {
                  backgroundColor: theme.accent.yellow,
                  borderColor: theme.neutral.black,
                },
              ]}>
              <AppText
                style={[
                  styles.introTitle,
                  { color: theme.neutral.black },
                ]}>
                Haii! Aku Mantra
              </AppText>
              <AppText
                style={[
                  styles.introBody,
                  { color: theme.neutral.black },
                ]}>
                Aku bakal nemenin kamu bikin profil. Cuma 5 pertanyaan, kurang dari 2 menit. Siap?
              </AppText>
            </View>
          </View>

          <View style={styles.welcomeActions}>
            <HardShadowButton
              borderColor={theme.neutral.black}
              borderWidth={border.bold}
              fillColor={theme.primary.red}
              fontFamily="Manrope_800ExtraBold"
              fontSize={font.size[16]}
              height={52}
              label="YUK KENALAN!"
              lineHeight={font.lineHeight[16]}
              mode={mode}
              onPress={onStart}
              shadowColor={theme.shadow.hard}
              shadowOffset={{ x: shadow.hard.x, y: shadow.hard.y }}
              textColor={colors.light.neutral.white}
              width={buttonWidth}
            />
            <Pressable
              accessibilityRole="link"
              onPress={onManual}
              style={styles.manualLink}>
              <AppText
                style={[
                  textStyles.label12,
                  styles.manualLinkText,
                  {
                    color: theme.text.secondary,
                    fontFamily: 'Manrope_700Bold',
                    fontWeight: undefined,
                  },
                ]}>
                nanti aja, isi manual
              </AppText>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

type ChatStepScreenProps = {
  campusQuery: string;
  draft: OnboardingDraft;
  insets: { top: number; bottom: number; left: number; right: number };
  learnPhase: 'skills' | 'goal';
  learnSkillsForGoal: string[];
  learnSkillInput: string;
  mode: ThemeMode;
  nicknameInput: string;
  onAddLearnSkill: () => void;
  onAddPortfolioFile: () => void;
  onClearPortfolioFile: () => void;
  onSelectPortfolioPlatform: (platform: string, url: string) => void;
  onAddTeachSkill: () => void;
  onCampusQueryChange: (value: string) => void;
  onCampusSelect: (campus: string) => void;
  onChangeLearnSkillInput: (value: string) => void;
  onChangeNicknameInput: (value: string) => void;
  onChangePortfolioInput: (value: string) => void;
  onChangeTeachSkillInput: (value: string) => void;
  onContinue: () => void;
  onGoalConfirm: () => void;
  onGoalChange: (goal: PartnerGoal) => void;
  onLearnSkillsConfirm: () => void;
  onLevelChange: (skill: string, level: SkillLevel) => void;
  onNicknameSubmit: () => void;
  onPortfolioSend: () => void;
  onSchoolTypeChange: (schoolType: SchoolType) => void;
  onStepBack: () => void;
  onTabChange: (tab: PortfolioTab) => void;
  onTeachSkillsConfirm: () => void;
  onToggleLearnSkill: (skill: string) => void;
  onToggleTeachSkill: (skill: string) => void;
  portfolioInput: string;
  portfolioPrefix: string;
  portfolioPlatform: string | null;
  portfolioTab: PortfolioTab;
  scrollRef: RefObject<ScrollViewInstance | null>;
  step: ChatStep;
  teachLevelIndex: number;
  teachPhase: 'skills' | 'levels';
  teachSkillsForLevels: string[];
  teachSkillInput: string;
};

function ChatStepScreen(props: ChatStepScreenProps) {
  const {
    campusQuery,
    draft,
    insets,
    learnPhase,
    learnSkillsForGoal,
    learnSkillInput,
    mode,
    nicknameInput,
    onAddLearnSkill,
    onAddPortfolioFile,
    onClearPortfolioFile,
    onSelectPortfolioPlatform,
    onAddTeachSkill,
    onCampusQueryChange,
    onCampusSelect,
    onChangeLearnSkillInput,
    onChangeNicknameInput,
    onChangePortfolioInput,
    onChangeTeachSkillInput,
    onContinue,
    onGoalConfirm,
    onGoalChange,
    onLearnSkillsConfirm,
    onLevelChange,
    onNicknameSubmit,
    onPortfolioSend,
    onSchoolTypeChange,
    onStepBack,
    onTabChange,
    onTeachSkillsConfirm,
    onToggleLearnSkill,
    onToggleTeachSkill,
    portfolioInput,
    portfolioPrefix,
    portfolioPlatform,
    portfolioTab,
    scrollRef,
    step,
    teachLevelIndex,
    teachPhase,
    teachSkillsForLevels,
    teachSkillInput,
  } = props;
  const theme = colors[mode];
  const inputValue =
    step === 1
      ? draft.nicknameSubmitted
        ? campusQuery
        : nicknameInput
      : step === 2
        ? teachPhase === 'skills' ? teachSkillInput : ''
        : step === 3
          ? learnPhase === 'skills' ? learnSkillInput : ''
          : portfolioInput;
  const placeholder =
    step === 1
      ? draft.nicknameSubmitted
        ? 'atau ketik nama kampusmu...'
        : 'nama panggilan'
      : step === 2
        ? 'tambah skill lain...'
        : step === 3
          ? 'ketik skill yang mau dipelajari...'
          : 'tempel link portofolio...';
  const actionLabel =
    (step === 2 && teachPhase === 'skills' && teachSkillInput.trim()) ||
    (step === 3 && learnPhase === 'skills' && learnSkillInput.trim())
      ? '+'
      : '➤';
  const showInputBar =
    step !== 4 &&
    (step !== 2 || teachPhase === 'skills') &&
    (step !== 3 || learnPhase === 'skills');
  const bottomPadding =
    Platform.OS === 'web'
      ? space[12]
      : Math.max(space[8], Math.min(insets.bottom, space[12]));

  const handleInputChange = (value: string) => {
    if (step === 1) {
      if (draft.nicknameSubmitted) {
        onCampusQueryChange(value);
      } else {
        onChangeNicknameInput(value);
      }
    } else if (step === 2) {
      onChangeTeachSkillInput(value);
    } else if (step === 3) {
      onChangeLearnSkillInput(value);
    } else {
      onChangePortfolioInput(value);
    }
  };

  const handleInputSubmit = () => {
    if (step === 1) {
      onNicknameSubmit();
    } else if (step === 2) {
      if (teachPhase !== 'skills') {
        return;
      }
      if (teachSkillInput.trim()) {
        onAddTeachSkill();
      } else if (draft.teachSkills.length > 0) {
        onTeachSkillsConfirm();
      }
    } else if (step === 3) {
      if (learnPhase !== 'skills') {
        return;
      }
      if (learnSkillInput.trim()) {
        onAddLearnSkill();
      } else if (draft.learnSkills.length > 0) {
        onLearnSkillsConfirm();
      }
    } else {
      onPortfolioSend();
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top : 0}
      style={[
        styles.chatRoot,
        { backgroundColor: theme.neutral.surface },
      ]}>
      <ChatHeader
        mode={mode}
        onStepBack={onStepBack}
        step={step}
      />
      <ScrollView
        contentContainerStyle={styles.chatContent}
        keyboardShouldPersistTaps="handled"
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        style={styles.chatScroll}>
        {step === 1 && (
          <StepOneContent
            campusQuery={campusQuery}
            draft={draft}
            mode={mode}
            onCampusQueryChange={onCampusQueryChange}
            onCampusSelect={(campus) => {
              onCampusSelect(campus);
              onCampusQueryChange(campus);
            }}
            onSchoolTypeChange={onSchoolTypeChange}
          />
        )}
        {step === 2 && (
          <StepTwoContent
            draft={draft}
            mode={mode}
            onLevelChange={onLevelChange}
            onTeachSkillsConfirm={onTeachSkillsConfirm}
            onToggleSkill={onToggleTeachSkill}
            phase={teachPhase}
            skillIndex={teachLevelIndex}
            skillsForLevels={teachSkillsForLevels}
          />
        )}
        {step === 3 && (
          <StepThreeContent
            draft={draft}
            learnSkillsForGoal={learnSkillsForGoal}
            mode={mode}
            onGoalConfirm={onGoalConfirm}
            onGoalChange={onGoalChange}
            onLearnSkillsConfirm={onLearnSkillsConfirm}
            onToggleSkill={onToggleLearnSkill}
            phase={learnPhase}
            teachSkillsForLevels={teachSkillsForLevels}
          />
        )}
        {step === 4 && (
          <StepFourContent
            draft={draft}
            mode={mode}
            onAddFile={onAddPortfolioFile}
            onClearFile={onClearPortfolioFile}
            onSelectPlatform={onSelectPortfolioPlatform}
            onChangePortfolioInput={onChangePortfolioInput}
            onContinue={onContinue}
            onTabChange={onTabChange}
            portfolioPlatform={portfolioPlatform}
            portfolioTab={portfolioTab}
            portfolioInput={portfolioInput}
            portfolioPrefix={portfolioPrefix}
          />
        )}
      </ScrollView>
      {showInputBar && (
        <View
          style={[
            styles.inputBar,
            {
              backgroundColor: theme.neutral.white,
              borderColor: theme.neutral.black,
              paddingBottom: bottomPadding,
            },
          ]}>
          <ShadowSurface
            containerStyle={{ flexDirection: 'row', flex: 1 }}
            mode={mode}
            offset={space[2]}
            foregroundStyle={{ flex: 1 }}>
            <TextInput
              allowFontScaling={false}
              autoCapitalize="words"
              autoCorrect={false}
              onChangeText={handleInputChange}
              onSubmitEditing={handleInputSubmit}
              placeholder={placeholder}
              placeholderTextColor={theme.neutral.gray300}
              returnKeyType={step === 1 ? 'send' : 'done'}
              style={[
                styles.textInput,
                {
                  backgroundColor: theme.neutral.white,
                  borderColor: theme.neutral.black,
                  borderWidth: border.bold,
                  color: theme.text.primary,
                },
              ]}
              value={inputValue}
            />
          </ShadowSurface>
          <ShadowSurface
            accessibilityLabel={actionLabel}
            containerStyle={{ height: 48, width: 48 }}
            mode={mode}
            offset={space[2]}
            onPress={handleInputSubmit}
            foregroundStyle={[
              styles.inputAction,
              {
                backgroundColor: theme.primary.red,
                borderColor: theme.neutral.black,
              },
            ]}>
            <AppText
              style={[
                styles.inputActionText,
                { color: colors.light.neutral.white },
              ]}>
              {actionLabel}
            </AppText>
          </ShadowSurface>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

function ChatHeader({
  mode,
  onStepBack,
  step,
}: {
  mode: ThemeMode;
  onStepBack: () => void;
  step: ChatStep;
}) {
  const theme = colors[mode];

  return (
    <View
      style={[
        styles.chatHeader,
        {
          backgroundColor: theme.neutral.white,
          borderColor: theme.neutral.black,
        },
      ]}>
      <ShadowSurface
        accessibilityLabel="Kembali ke langkah sebelumnya"
        mode={mode}
        offset={space[2]}
        onPress={onStepBack}
        foregroundStyle={[
          styles.headerAvatarFrame,
          {
            backgroundColor: theme.accent.yellow,
            borderColor: theme.neutral.black,
          },
        ]}>
        <Image
          contentFit="contain"
          source={headerAvatars[step]}
          style={[
            styles.headerAvatar,
            { transform: headerAvatarTransforms[step] },
          ]}
        />
      </ShadowSurface>
      <View style={styles.headerTitleGroup}>
        <AppText
          style={[
            styles.headerName,
            { color: theme.text.primary },
          ]}>
          Mantra
        </AppText>
        <View style={styles.onlineRow}>
          <View
            style={[
              styles.onlineDot,
              { backgroundColor: theme.status.success },
            ]}
          />
          <AppText
            style={[
              styles.headerSubtitle,
              { color: theme.text.secondary },
            ]}>
            maskot onboarding • online
          </AppText>
        </View>
      </View>
      <View style={styles.progressGroup}>
        <AppText
          style={[
            styles.progressText,
            { color: theme.text.primary },
          ]}>
          {step}/5
        </AppText>
        <View style={styles.progressSegments}>
          {Array.from({ length: 5 }, (_, index) => (
            <View
              key={index}
              style={[
                styles.progressSegment,
                {
                  backgroundColor:
                    index < step
                      ? theme.primary.red
                      : theme.neutral.white,
                  borderColor: theme.neutral.black,
                },
              ]}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

function BotMessage({
  children,
  mode,
  step,
  variant,
}: {
  children: ReactNode;
  mode: ThemeMode;
  step: ChatStep;
  variant?: 'secondary';
}) {
  const theme = colors[mode];
  const avatar =
    step === 2 && variant === 'secondary'
      ? require('@/assets/images/onboarding/bot-step-2-b.svg')
      : botAvatars[step];

  return (
    <View style={styles.messageRow}>
      <View style={styles.botAvatarFrame}>
        <Image contentFit="contain" source={avatar} style={styles.botAvatar} />
      </View>
      <ShadowSurface
        containerStyle={{ alignSelf: 'flex-start', maxWidth: '84%' }}
        mode={mode}
        offset={space[2]}
        foregroundStyle={[
          styles.bubble,
          {
            backgroundColor: theme.accent.yellow,
            borderColor: theme.neutral.black,
          },
        ]}>
        <AppText
          style={[
            styles.bubbleText,
            { color: theme.neutral.black },
          ]}>
          {children}
        </AppText>
      </ShadowSurface>
    </View>
  );
}

function UserMessage({
  children,
  mode,
}: {
  children: ReactNode;
  mode: ThemeMode;
}) {
  const theme = colors[mode];

  return (
    <View style={styles.userRow}>
      <ShadowSurface
        containerStyle={{ alignSelf: 'flex-end', maxWidth: '84%' }}
        mode={mode}
        offset={space[2]}
        foregroundStyle={[
          styles.userBubble,
          {
            backgroundColor: theme.primary.blue,
            borderColor: theme.neutral.black,
          },
        ]}>
        <AppText
          style={[
            styles.userBubbleText,
            { color: colors.light.neutral.white },
          ]}>
          {children}
        </AppText>
      </ShadowSurface>
    </View>
  );
}

function TypingIndicator({ mode }: { mode: ThemeMode }) {
  const theme = colors[mode];

  return (
    <View style={styles.typingRow}>
      {[0, 1, 2].map((dot) => (
        <View
          key={dot}
          style={[
            styles.typingDot,
            {
              backgroundColor: theme.text.secondary,
              opacity: dot === 1 ? 0.55 : 1,
            },
          ]}
        />
      ))}
    </View>
  );
}

function StepOneContent({
  campusQuery,
  draft,
  mode,
  onCampusQueryChange,
  onCampusSelect,
  onSchoolTypeChange,
}: {
  campusQuery: string;
  draft: OnboardingDraft;
  mode: ThemeMode;
  onCampusQueryChange: (value: string) => void;
  onCampusSelect: (campus: string) => void;
  onSchoolTypeChange: (schoolType: SchoolType) => void;
}) {
  const theme = colors[mode];
  const matches = campusSuggestions.filter((campus) =>
    `${campus.name} ${campus.city}`
      .toLocaleLowerCase()
      .includes(campusQuery.trim().toLocaleLowerCase()),
  );

  return (
    <>
      <BotMessage mode={mode} step={1}>
        Pertama, siapa nama panggilanmu?
      </BotMessage>
      {draft.nicknameSubmitted && (
        <>
          <UserMessage mode={mode}>{draft.nickname}</UserMessage>
          <BotMessage mode={mode} step={1}>
            Nama yang keren, {draft.nickname}! Sekarang kamu kuliah atau sekolah di mana?
          </BotMessage>
          <View style={styles.chipRow}>
            {(['Kuliah', 'SMA/SMK'] as const).map((schoolType) => {
              const selected = draft.schoolType === schoolType;
              return (
                <ChoiceChip
                  key={schoolType}
                  label={`${schoolType === 'Kuliah' ? '🎓 ' : '🏫 '}${schoolType}`}
                  mode={mode}
                  onPress={() => onSchoolTypeChange(schoolType)}
                  selected={selected}
                />
              );
            })}
          </View>
          <ShadowSurface
            mode={mode}
            offset={space[4]}
            foregroundStyle={[
              styles.campusPicker,
              {
                backgroundColor: theme.neutral.white,
                borderColor: theme.neutral.black,
              },
            ]}>
            <View
              style={[
                styles.searchBox,
                {
                  backgroundColor: theme.neutral.white,
                  borderColor: theme.neutral.black,
                },
              ]}>
              <AppText style={{ color: theme.text.secondary }}>🔍</AppText>
              <TextInput
                allowFontScaling={false}
                autoCapitalize="words"
                autoCorrect={false}
                onChangeText={onCampusQueryChange}
                placeholder="cari nama kampus"
                placeholderTextColor={theme.neutral.gray300}
                style={[
                  styles.searchTextInput,
                  { color: theme.text.primary },
                ]}
                value={campusQuery}
              />
            </View>
            {matches.map((campus) => {
              const selected = draft.campus === campus.name;
              return (
                <Pressable
                  accessibilityRole="button"
                  key={campus.name}
                  onPress={() => onCampusSelect(campus.name)}
                  style={[
                    styles.campusOption,
                    selected && {
                      backgroundColor: theme.accent.yellow,
                      borderColor: theme.neutral.black,
                      borderWidth: border.bold,
                    },
                  ]}>
                  <AppText style={{ color: theme.text.primary }}>🏛️</AppText>
                  <View style={styles.campusTextGroup}>
                    <AppText
                      style={[
                        styles.campusName,
                        { color: theme.text.primary },
                      ]}>
                      {campus.name}
                    </AppText>
                    <AppText
                      style={[
                        styles.campusCity,
                        { color: theme.text.secondary },
                      ]}>
                      {campus.city}
                    </AppText>
                  </View>
                  {selected && (
                    <AppText style={{ color: theme.neutral.black }}>✓</AppText>
                  )}
                </Pressable>
              );
            })}
            {matches.length === 0 && (
              <Pressable
                accessibilityRole="button"
                onPress={() => onCampusSelect(campusQuery.trim())}
                style={[
                  styles.campusOption,
                  { backgroundColor: theme.accent.yellow },
                ]}>
                <AppText
                  style={[
                    styles.campusName,
                    { color: theme.neutral.black },
                  ]}>
                  Gunakan &quot;{campusQuery.trim()}&quot;
                </AppText>
              </Pressable>
            )}
          </ShadowSurface>
          <TypingIndicator mode={mode} />
        </>
      )}
    </>
  );
}

function StepTwoContent({
  draft,
  mode,
  onLevelChange,
  onTeachSkillsConfirm,
  onToggleSkill,
  phase,
  skillIndex,
  skillsForLevels,
}: {
  draft: OnboardingDraft;
  mode: ThemeMode;
  onLevelChange: (skill: string, level: SkillLevel) => void;
  onTeachSkillsConfirm: () => void;
  onToggleSkill: (skill: string) => void;
  phase: 'skills' | 'levels';
  skillIndex: number;
  skillsForLevels: string[];
}) {
  const theme = colors[mode];
  const highlightedSkill = skillsForLevels[skillIndex] ?? '';
  const activeLevel = draft.skillLevels[highlightedSkill] ?? 'Lumayan';

  return (
    <>
      {phase === 'skills' ? (
        <>
          <UserMessage mode={mode}>
            {draft.campus || 'Telkom University'} • {draft.major} {draft.graduationYear}
          </UserMessage>
          <BotMessage mode={mode} step={2}>
            Wih anak desain! Sekarang bagian serunya: kamu jago apa? Pilih skill yang bisa kamu ajarin.
          </BotMessage>
          <ShadowSurface
            mode={mode}
            offset={space[4]}
            foregroundStyle={[
              styles.skillPanel,
              {
                backgroundColor: theme.neutral.white,
                borderColor: theme.neutral.black,
              },
            ]}>
            {teachSkillCategories.map((category) => (
              <View key={category.name} style={styles.skillCategory}>
                <AppText
                  style={[
                    styles.sectionLabel,
                    { color: theme.text.secondary },
                  ]}>
                  {category.name}
                </AppText>
                <View style={styles.skillCategoryChips}>
                  {category.skills.map((skill) => (
                    <ChoiceChip
                      key={skill}
                      label={skill}
                      mode={mode}
                      onPress={() => onToggleSkill(skill)}
                      selected={draft.teachSkills.includes(skill)}
                    />
                  ))}
                </View>
              </View>
            ))}
            {draft.customTeachSkills.length > 0 && (
              <View style={styles.skillCategory}>
                <AppText
                  style={[
                    styles.sectionLabel,
                    { color: theme.text.secondary },
                  ]}>
                  TAMBAHAN
                </AppText>
                <View style={styles.skillCategoryChips}>
                  {draft.customTeachSkills.map((skill) => (
                    <ChoiceChip
                      key={skill}
                      label={skill}
                      mode={mode}
                      onPress={() => onToggleSkill(skill)}
                      selected={draft.teachSkills.includes(skill)}
                    />
                  ))}
                </View>
              </View>
            )}
            <View style={styles.selectedCountRow}>
              <AppText
                style={[
                  styles.selectedCount,
                  { color: theme.primary.red },
                ]}>
                {draft.teachSkills.length} dipilih
              </AppText>
              <AppText
                style={[
                  styles.selectedHint,
                  { color: theme.text.secondary },
                ]}>
                • bagus! makin banyak makin gampang di-match
              </AppText>
            </View>
          </ShadowSurface>
          {draft.teachSkills.length > 0 && (
            <SmallAction
              label="Lanjut ➤"
              mode={mode}
              onPress={onTeachSkillsConfirm}
              primary
            />
          )}
        </>
      ) : (
        <>
          <UserMessage mode={mode}>
            {formatSkillList(skillsForLevels)}
          </UserMessage>
          {skillsForLevels.slice(0, skillIndex).map((skill) => (
            <UserMessage key={skill} mode={mode}>
              {skill}: {draft.skillLevels[skill]}
            </UserMessage>
          ))}
          <BotMessage mode={mode} step={2} variant="secondary">
            Seberapa jago kamu di {highlightedSkill}?
          </BotMessage>
          <ShadowSurface
            mode={mode}
            offset={space[4]}
            foregroundStyle={[
              styles.levelPanel,
              {
                backgroundColor: theme.accent.yellow,
                borderColor: theme.neutral.black,
              },
            ]}>
            <View style={styles.levelOptions}>
              {(['Pemula', 'Lumayan', 'Jago'] as const).map((level) => {
                const selected = activeLevel === level;
                return (
                  <Pressable
                    accessibilityRole="button"
                    key={level}
                    onPress={() => onLevelChange(highlightedSkill, level)}
                    style={[
                      styles.levelOption,
                      {
                        backgroundColor: selected
                          ? theme.neutral.black
                          : theme.neutral.white,
                        borderColor: theme.neutral.black,
                      },
                    ]}>
                    <AppText
                      style={[
                        styles.chipText,
                        {
                          color: selected
                            ? colors.light.neutral.white
                            : theme.text.primary,
                          fontFamily: 'Manrope_700Bold',
                          fontWeight: undefined,
                        },
                      ]}>
                      {level}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </ShadowSurface>
        </>
      )}
    </>
  );
}

function StepThreeContent({
  draft,
  learnSkillsForGoal,
  mode,
  onGoalConfirm,
  onGoalChange,
  onLearnSkillsConfirm,
  onToggleSkill,
  phase,
  teachSkillsForLevels,
}: {
  draft: OnboardingDraft;
  learnSkillsForGoal: string[];
  mode: ThemeMode;
  onGoalConfirm: () => void;
  onGoalChange: (goal: PartnerGoal) => void;
  onLearnSkillsConfirm: () => void;
  onToggleSkill: (skill: string) => void;
  phase: 'skills' | 'goal';
  teachSkillsForLevels: string[];
}) {
  const theme = colors[mode];

  return (
    <>
      {teachSkillsForLevels.map((skill) => (
        <UserMessage key={skill} mode={mode}>
          {skill}: {draft.skillLevels[skill]}
        </UserMessage>
      ))}
      {phase === 'skills' ? (
        <>
          <BotMessage mode={mode} step={3}>
            Oke, sekarang kebalikannya. Kamu pengen belajar apa? 🤔
          </BotMessage>
          <View style={styles.chipRow}>
            {learnSkills.map((skill) => (
              <ChoiceChip
                key={skill}
                label={skill}
                mode={mode}
                onPress={() => onToggleSkill(skill)}
                selected={draft.learnSkills.includes(skill)}
                selectedColor={theme.accent.mint}
                selectedTextColor={theme.neutral.black}
              />
            ))}
            {draft.customLearnSkills.map((skill) => (
              <ChoiceChip
                key={skill}
                label={skill}
                mode={mode}
                onPress={() => onToggleSkill(skill)}
                selected={draft.learnSkills.includes(skill)}
                selectedColor={theme.accent.mint}
                selectedTextColor={theme.neutral.black}
              />
            ))}
          </View>
          {draft.learnSkills.length > 0 && (
            <SmallAction
              label="Lanjut ➤"
              mode={mode}
              onPress={onLearnSkillsConfirm}
              primary
            />
          )}
        </>
      ) : (
        <>
          <UserMessage mode={mode}>
            {formatSkillList(learnSkillsForGoal)}
          </UserMessage>
          <BotMessage mode={mode} step={3}>
            Mantap! Ada {mockMatchCounts.campusSkillMatches} orang di kampusmu yang bisa ngajarin {learnSkillsForGoal[0]} 👀 Terakhir, kamu lagi nyari apa?
          </BotMessage>
          <View style={styles.goalList}>
            {partnerGoalOptions.map((option) => {
              const selected = draft.partnerGoal === option.title;
              return (
                <ShadowSurface
                  key={option.title}
                  mode={mode}
                  offset={selected ? space[4] : space[2]}
                  onPress={() => onGoalChange(option.title)}
                  foregroundStyle={[
                    styles.goalCard,
                    {
                      backgroundColor: selected
                        ? theme.accent.sky
                        : theme.neutral.white,
                      borderColor: theme.neutral.black,
                    },
                  ]}>
                  <View style={styles.goalTextGroup}>
                    <AppText
                      style={[
                        styles.goalTitle,
                        {
                          color: selected
                            ? colors.light.text.primary
                            : theme.text.primary,
                        },
                      ]}>
                      {option.title}
                    </AppText>
                    <AppText
                      style={[
                        styles.goalSubtitle,
                        {
                          color: selected
                            ? colors.light.text.secondary
                            : theme.text.secondary,
                        },
                      ]}>
                      {option.subtitle}
                    </AppText>
                  </View>
                  <View
                    style={[
                      styles.radio,
                      {
                        backgroundColor: theme.neutral.white,
                        borderColor: selected
                          ? colors.light.neutral.black
                          : theme.neutral.black,
                        borderWidth: border.thin,
                      },
                    ]}>
                    {selected && (
                      <View
                        style={[
                          styles.radioSelected,
                          { backgroundColor: theme.primary.red },
                        ]}
                      />
                    )}
                  </View>
                </ShadowSurface>
              );
            })}
          </View>
          <SmallAction
            label="Lanjut ➤"
            mode={mode}
            onPress={onGoalConfirm}
            primary
          />
        </>
      )}
    </>
  );
}

function StepFourContent({
  draft,
  mode,
  onAddFile,
  onClearFile,
  onSelectPlatform,
  onChangePortfolioInput,
  onContinue,
  onTabChange,
  portfolioPlatform,
  portfolioInput,
  portfolioPrefix,
  portfolioTab,
}: {
  draft: OnboardingDraft;
  mode: ThemeMode;
  onAddFile: () => void;
  onClearFile: () => void;
  onSelectPlatform: (platform: string, url: string) => void;
  onChangePortfolioInput: (value: string) => void;
  onContinue: () => void;
  onTabChange: (tab: PortfolioTab) => void;
  portfolioPlatform: string | null;
  portfolioInput: string;
  portfolioPrefix: string;
  portfolioTab: PortfolioTab;
}) {
  const theme = colors[mode];
  const selectedPlatform = quickPortfolioPlatforms.find(
    (platform) => platform.platform === portfolioPlatform,
  );
  const hasPortfolio =
    draft.portfolioFile !== null ||
    draft.portfolioLinks.length > 0 ||
    (portfolioInput.trim().length > 0 &&
      portfolioInput.trim() !== portfolioPrefix.trim());

  return (
    <>
      <UserMessage mode={mode}>{draft.partnerGoal}</UserMessage>
      <BotMessage mode={mode} step={4}>
        Satu lagi! Punya portofolio? Kalau ada, profilmu bakal 3x lebih dilirik 😎
      </BotMessage>
      <ShadowSurface
        mode={mode}
        offset={space[4]}
        foregroundStyle={[
          styles.portfolioPanel,
          {
            backgroundColor: theme.neutral.white,
            borderColor: theme.neutral.black,
          },
        ]}>
        <View style={styles.portfolioTabs}>
          {(['File', 'Link'] as const).map((tab) => {
            const selected = portfolioTab === tab;
            return (
              <Pressable
                accessibilityRole="button"
                key={tab}
                onPress={() => onTabChange(tab)}
                style={[
                  styles.portfolioTab,
                  {
                    backgroundColor: selected
                      ? theme.primary.blue
                      : theme.neutral.white,
                    borderColor: theme.neutral.black,
                  },
                ]}>
                <AppText
                  style={[
                    styles.chipText,
                    {
                      color: selected
                        ? colors.light.neutral.white
                        : theme.text.primary,
                      fontFamily: 'Manrope_700Bold',
                      fontWeight: undefined,
                    },
                  ]}>
                  {tab === 'File' ? '📁 File' : '🔗 Link'}
                </AppText>
              </Pressable>
            );
          })}
        </View>
        {portfolioTab === 'File' && (
          <Pressable
            accessibilityRole="button"
            onPress={onAddFile}
            style={[
              styles.dropzone,
              {
                backgroundColor: theme.neutral.grid,
                borderColor: theme.neutral.black,
              },
            ]}>
            <AppText
              style={[
                styles.dropzoneIcon,
                { color: theme.text.primary },
              ]}>
              {draft.portfolioFile ? '✓' : '📤'}
            </AppText>
            <AppText
              style={[
                styles.goalTitle,
                { color: theme.text.primary },
              ]}>
              {draft.portfolioFile ? 'Ganti file' : 'Tap buat upload'}
            </AppText>
            <AppText
              style={[
                styles.campusCity,
                { color: theme.text.secondary },
              ]}>
              PDF / JPG / PNG • maks 10 MB
            </AppText>
          </Pressable>
        )}
        {portfolioTab === 'File' && draft.portfolioFile !== null && (
          <View
            style={[
              styles.portfolioFileRow,
              {
                backgroundColor: theme.neutral.white,
                borderColor: theme.neutral.black,
              },
            ]}>
            <AppText
              numberOfLines={1}
              style={[
                styles.portfolioFileName,
                { color: theme.text.primary, flex: 1 },
              ]}>
              {draft.portfolioFile}
            </AppText>
            <Pressable
              accessibilityLabel="Hapus file portofolio"
              accessibilityRole="button"
              onPress={onClearFile}
              style={[
                styles.portfolioClearButton,
                {
                  backgroundColor: theme.neutral.white,
                  borderColor: theme.neutral.black,
                },
              ]}>
              <AppText
                style={[
                  styles.portfolioFileName,
                  { color: theme.text.primary },
                ]}>
                ×
              </AppText>
            </Pressable>
          </View>
        )}
        {portfolioTab === 'Link' && (
          <>
            <View style={styles.chipRow}>
              {quickPortfolioPlatforms.map((item) => {
                const selected = portfolioPlatform === item.platform;
                return (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    key={item.platform}
                    onPress={() => onSelectPlatform(item.platform, item.url)}
                    style={[
                      styles.platformChip,
                      {
                        backgroundColor: selected
                          ? theme.accent.mint
                          : theme.neutral.white,
                        borderColor: theme.neutral.black,
                      },
                    ]}>
                    <AppText
                      style={[
                        styles.textTiny,
                        {
                          color: selected
                            ? colors.light.neutral.black
                            : theme.text.primary,
                          fontFamily: 'Manrope_700Bold',
                          fontWeight: undefined,
                        },
                      ]}>
                      {item.platform}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
            <TextInput
              allowFontScaling={false}
              autoCapitalize="none"
              autoCorrect={false}
              onChangeText={onChangePortfolioInput}
              onSubmitEditing={onContinue}
              placeholder={
                selectedPlatform
                  ? `Tempel link ${selectedPlatform.platform}...`
                  : 'tempel link portofolio...'
              }
              placeholderTextColor={theme.neutral.gray300}
              returnKeyType="send"
              style={[
                styles.portfolioLinkInput,
                {
                  backgroundColor: theme.neutral.white,
                  borderColor: theme.neutral.black,
                  color: theme.text.primary,
                },
              ]}
              value={portfolioInput}
            />
          </>
        )}
      </ShadowSurface>
      {(draft.portfolioFile !== null || draft.portfolioLinks.length > 0) && (
        <AppText
          style={[
            styles.portfolioCaption,
            { color: theme.text.secondary },
          ]}>
          {[
            ...(draft.portfolioFile !== null ? ['1 file tersimpan'] : []),
            ...(draft.portfolioLinks.length > 0
              ? [
                  draft.portfolioLinks.length === 1
                    ? 'Link tersimpan'
                    : `${draft.portfolioLinks.length} link tersimpan`,
                ]
              : []),
          ].join(' • ')}
        </AppText>
      )}
      <SmallAction
        label={hasPortfolio ? 'Lanjut →' : 'Lewati dulu'}
        mode={mode}
        onPress={onContinue}
        primary={hasPortfolio}
      />
    </>
  );
}

function ChoiceChip({
  label,
  mode,
  onPress,
  selected,
  selectedColor,
  selectedTextColor,
}: {
  label: string;
  mode: ThemeMode;
  onPress: () => void;
  selected: boolean;
  selectedColor?: string;
  selectedTextColor?: string;
}) {
  const theme = colors[mode];

  return (
    <ShadowSurface
      accessibilityState={{ selected }}
      mode={mode}
      offset={selected ? space[4] : space[2]}
      onPress={onPress}
      foregroundStyle={[
        styles.choiceChip,
        {
          backgroundColor: selected
            ? selectedColor ?? theme.primary.blue
            : theme.neutral.white,
          borderColor: theme.neutral.black,
        },
      ]}>
      <AppText
        style={[
          selected ? styles.selectedChipText : styles.chipText,
          {
            color: selected
              ? selectedTextColor ??
                (selectedColor ? theme.neutral.black : colors.light.neutral.white)
              : theme.text.primary,
          },
        ]}>
        {selected ? `✓ ${label}` : label}
      </AppText>
    </ShadowSurface>
  );
}

function SmallAction({
  label,
  mode,
  onPress,
  primary = false,
}: {
  label: string;
  mode: ThemeMode;
  onPress: () => void;
  primary?: boolean;
}) {
  const theme = colors[mode];

  return (
    <ShadowSurface
      mode={mode}
      offset={primary ? space[4] : space[2]}
      onPress={onPress}
      foregroundStyle={[
        styles.stepAction,
        {
          backgroundColor: primary ? theme.primary.red : theme.neutral.white,
          borderColor: theme.neutral.black,
        },
      ]}>
      <AppText
        style={[
          styles.chipText,
          {
            color: primary ? colors.light.neutral.white : theme.text.primary,
            fontFamily: primary ? 'Manrope_800ExtraBold' : 'Manrope_500Medium',
            fontWeight: undefined,
          },
        ]}>
        {label}
      </AppText>
    </ShadowSurface>
  );
}

function ShadowSurface({
  accessibilityState,
  accessibilityLabel,
  children,
  containerStyle,
  foregroundStyle,
  mode,
  offset,
  onPress,
}: {
  accessibilityState?: { selected: boolean };
  accessibilityLabel?: string;
  children: ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  foregroundStyle: StyleProp<ViewStyle>;
  mode: ThemeMode;
  offset: number;
  onPress?: () => void;
}) {
  const foreground = onPress ? (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={accessibilityState}
      onPress={onPress}
      style={foregroundStyle}>
      {children}
    </Pressable>
  ) : (
    <View style={foregroundStyle}>{children}</View>
  );

  return (
    <View
      style={[
        styles.shadowSurfaceContainer,
        { paddingBottom: offset, paddingRight: offset },
        containerStyle,
      ]}>
      <View
        pointerEvents="none"
        style={[
          styles.shadowSurfaceLayer,
          {
            backgroundColor: colors[mode].shadow.hard,
            left: offset,
            top: offset,
          },
        ]}
      />
      {foreground}
    </View>
  );
}

function CompletionScreen({
  draft,
  mode,
  onEditProfile,
  onStartSwipe,
  stageHeight,
}: {
  draft: OnboardingDraft;
  mode: ThemeMode;
  onEditProfile: () => void;
  onStartSwipe: () => void;
  stageHeight: number;
}) {
  const theme = colors[mode];
  const verticalLines = Math.ceil(DESIGN_WIDTH / space[40]);
  const horizontalLines = Math.ceil(stageHeight / space[40]);
  const buttonWidth = DESIGN_WIDTH - space[24] * 2 - shadow.hard.x;

  return (
    <View
      style={[
        styles.screen,
        { backgroundColor: theme.accent.yellow },
      ]}>
      <View pointerEvents="none" style={styles.completionGrid}>
        {Array.from({ length: verticalLines }, (_, index) => (
          <View
            key={`v-${index}`}
            style={[
              styles.completionGridVertical,
              {
                backgroundColor: theme.neutral.black,
                left: index * space[40],
              },
            ]}
          />
        ))}
        {Array.from({ length: horizontalLines }, (_, index) => (
          <View
            key={`h-${index}`}
            style={[
              styles.completionGridHorizontal,
              {
                backgroundColor: theme.neutral.black,
                top: index * space[40],
              },
            ]}
          />
        ))}
      </View>
      <ScrollView
        contentContainerStyle={styles.completionScroll}
        showsVerticalScrollIndicator={false}>
        <View style={styles.completionContent}>
          <View style={styles.completionHeading}>
            {completionStars.map((source, index) => (
              <Image
                contentFit="contain"
                key={index}
                source={source}
                style={[
                  styles.completionStar,
                  completionStarStyles[index],
                ]}
              />
            ))}
            <Image
              contentFit="contain"
              source={require('@/assets/images/onboarding/completion-mascot.svg')}
              style={styles.completionMascot}
            />
            <AppText
              style={[
                styles.completionTitle,
                { color: theme.text.primary },
              ]}>
              YEAY!
            </AppText>
            <AppText
              style={[
                styles.completionSubtitle,
                { color: theme.text.primary },
              ]}>
              Kartu skill-mu udah jadi
            </AppText>
          </View>
          <View style={styles.completionCardFrame}>
            <SkillCard draft={draft} mode={mode} />
          </View>
          <View style={styles.completionFooter}>
            <AppText
              style={[
                styles.completionMatchText,
                { color: theme.text.primary },
              ]}>
              Mantra udah nemu {mockMatchCounts.profileMatches} orang yang cocok buat kamu
            </AppText>
            <HardShadowButton
              borderColor={theme.neutral.black}
              borderWidth={border.bold}
              fillColor={theme.primary.red}
              fontFamily="Manrope_800ExtraBold"
              fontSize={font.size[16]}
              height={56}
              label="MULAI SWIPE →"
              lineHeight={font.lineHeight[16]}
              mode={mode}
              onPress={onStartSwipe}
              shadowColor={theme.shadow.hard}
              shadowOffset={{ x: shadow.hard.x, y: shadow.hard.y }}
              textColor={colors.light.neutral.white}
              width={buttonWidth}
            />
            <Pressable
              accessibilityRole="link"
              onPress={onEditProfile}
              style={styles.editProfileLink}>
              <AppText
                style={[
                  styles.chipText,
                  {
                    color: theme.neutral.black,
                    fontFamily: 'Manrope_700Bold',
                    fontWeight: undefined,
                  },
                ]}>
                edit profil dulu
              </AppText>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
