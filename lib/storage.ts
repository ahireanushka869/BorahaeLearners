import AsyncStorage from "@react-native-async-storage/async-storage";

export type UserProfile = {
  name: string;
  age: string;
  email: string;
  phone: string;
};

export type LearningMode = "chat" | "learn";

export type LanguageOption = {
  code: string;
  name: string;
  nativeName: string;
  romanizationLabel: string;
  accent: string;
};

export const STORAGE_KEYS = {
  profile: "borahae.profile",
  language: "borahae.language",
  progress: "borahae.progress",
} as const;

export const LANGUAGES: LanguageOption[] = [
  {
    code: "ko",
    name: "Korean",
    nativeName: "한국어",
    romanizationLabel: "Romanization",
    accent: "#ef5da8",
  },
  {
    code: "de",
    name: "German",
    nativeName: "Deutsch",
    romanizationLabel: "Pronunciation guide",
    accent: "#3f8efc",
  },
  {
    code: "zh",
    name: "Chinese",
    nativeName: "中文",
    romanizationLabel: "Pinyin",
    accent: "#ff7a59",
  },
  {
    code: "ja",
    name: "Japanese",
    nativeName: "日本語",
    romanizationLabel: "Romaji",
    accent: "#ffb703",
  },
  {
    code: "fr",
    name: "French",
    nativeName: "Francais",
    romanizationLabel: "Pronunciation guide",
    accent: "#43aa8b",
  },
  {
    code: "es",
    name: "Spanish",
    nativeName: "Espanol",
    romanizationLabel: "Pronunciation guide",
    accent: "#f94144",
  },
  {
    code: "th",
    name: "Thai",
    nativeName: "ไทย",
    romanizationLabel: "Romanization",
    accent: "#8e44ad",
  },
];

export async function saveUserProfile(profile: UserProfile) {
  await AsyncStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
}

export async function getUserProfile() {
  const raw = await AsyncStorage.getItem(STORAGE_KEYS.profile);
  return raw ? (JSON.parse(raw) as UserProfile) : null;
}

export async function saveSelectedLanguage(languageCode: string) {
  await AsyncStorage.setItem(STORAGE_KEYS.language, languageCode);
}

export async function getSelectedLanguage() {
  return AsyncStorage.getItem(STORAGE_KEYS.language);
}

export function getLanguageByCode(code?: string | string[]) {
  const value = Array.isArray(code) ? code[0] : code;
  return LANGUAGES.find((language) => language.code === value) ?? LANGUAGES[0];
}
