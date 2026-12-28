export type SchoolType = 'Kuliah' | 'SMA/SMK';
export type SkillLevel = 'Pemula' | 'Lumayan' | 'Jago';
export type PartnerGoal =
  | 'Partner tukar skill'
  | 'Teman project'
  | 'Mentor';
export type PortfolioTab = 'File' | 'Link';
export type OnboardingStep = 0 | 1 | 2 | 3 | 4 | 5;
export type ChatStep = 1 | 2 | 3 | 4;

export type CampusSuggestion = {
  name: string;
  city: string;
};

export type SkillCategory = {
  name: string;
  skills: string[];
};

export type PartnerGoalOption = {
  title: PartnerGoal;
  subtitle: string;
};

export type PortfolioLink = {
  platform: string;
  url: string;
};

export type OnboardingDraft = {
  nickname: string;
  nicknameSubmitted: boolean;
  schoolType: SchoolType;
  campus: string;
  major: string;
  graduationYear: string;
  teachSkills: string[];
  customTeachSkills: string[];
  skillLevels: Record<string, SkillLevel>;
  learnSkills: string[];
  customLearnSkills: string[];
  partnerGoal: PartnerGoal;
  portfolioFile: string | null;
  portfolioLinks: PortfolioLink[];
};

export const initialOnboardingDraft: OnboardingDraft = {
  nickname: '',
  nicknameSubmitted: false,
  schoolType: 'Kuliah',
  campus: '',
  major: 'Desain Produk',
  graduationYear: '2023',
  teachSkills: ['UI/UX', 'Figma', 'Public Speaking'],
  customTeachSkills: [],
  skillLevels: { 'UI/UX': 'Lumayan' },
  learnSkills: ['JavaScript', 'Mandarin'],
  customLearnSkills: [],
  partnerGoal: 'Partner tukar skill',
  portfolioFile: null,
  portfolioLinks: [],
};

// TODO: fetch campuses from DB
export const campusSuggestions: CampusSuggestion[] = [
  { name: 'Telkom University', city: 'Bandung' },
  { name: 'Telkom University Surabaya', city: 'Surabaya' },
  { name: 'Telkom University Purwokerto', city: 'Purwokerto' },
];

export const teachSkillCategories: SkillCategory[] = [
  { name: 'KREATIF', skills: ['UI/UX', 'Figma', 'Ilustrasi', 'Fotografi'] },
  { name: 'TEKNOLOGI', skills: ['Web Dev', 'Python', 'Data'] },
  { name: 'LAINNYA', skills: ['Public Speaking', 'English', 'Gitar'] },
];

export const learnSkills = [
  'JavaScript',
  'Mandarin',
  'Gitar',
  'Excel',
  'Copywriting',
  'Basket',
  'Fotografi',
];

export const partnerGoalOptions: PartnerGoalOption[] = [
  {
    title: 'Partner tukar skill',
    subtitle: 'saling ngajarin 1 on 1',
  },
  {
    title: 'Teman project',
    subtitle: 'lomba, tugas, side project',
  },
  {
    title: 'Mentor',
    subtitle: 'belajar dari kakak tingkat',
  },
];

export const quickPortfolioPlatforms: PortfolioLink[] = [
  { platform: 'Behance', url: 'https://behance.net/abhista' },
  { platform: 'Dribbble', url: 'https://dribbble.com/abhista' },
  { platform: 'GitHub', url: 'https://github.com/abhista' },
  { platform: 'Drive', url: 'https://drive.google.com/abhista' },
];

export const mockMatchCounts = {
  campusSkillMatches: 24,
  profileMatches: 12,
} as const;
