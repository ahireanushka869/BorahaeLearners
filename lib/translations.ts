import { getLanguageByCode } from "./storage";

type TranslationResult = {
  language: ReturnType<typeof getLanguageByCode>;
  translation: string;
  romanized: string;
  englishMeaning: string;
  sourceLanguage: string;
  provider: "live" | "fallback";
};

const fallbackTranslations: Record<
  string,
  Record<string, { translation: string; romanized: string; englishMeaning: string }>
> = {
  ko: {
    hello: {
      translation: "안녕하세요",
      romanized: "annyeonghaseyo",
      englishMeaning: "hello",
    },
    "thank you": {
      translation: "감사합니다",
      romanized: "gamsahamnida",
      englishMeaning: "thank you",
    },
    "annyeong": {
      translation: "안녕",
      romanized: "annyeong",
      englishMeaning: "hi / hello",
    },
  },
  ja: {
    hello: {
      translation: "こんにちは",
      romanized: "konnichiwa",
      englishMeaning: "hello",
    },
    "thank you": {
      translation: "ありがとうございます",
      romanized: "arigatou gozaimasu",
      englishMeaning: "thank you",
    },
    sayonara: {
      translation: "さようなら",
      romanized: "sayonara",
      englishMeaning: "goodbye",
    },
  },
  zh: {
    hello: {
      translation: "你好",
      romanized: "ni hao",
      englishMeaning: "hello",
    },
    "thank you": {
      translation: "谢谢",
      romanized: "xie xie",
      englishMeaning: "thank you",
    },
  },
};

function normalizeRomanizedText(value?: string | null) {
  if (!value) {
    return "";
  }

  return value.replace(/\s+/g, " ").trim();
}

function extractTranslationFromPayload(payload: unknown) {
  if (!Array.isArray(payload) || !Array.isArray(payload[0])) {
    return { translation: "", romanized: "", sourceLanguage: "auto" };
  }

  const sentences = payload[0] as unknown[];
  const translation = sentences
    .map((entry) => (Array.isArray(entry) && typeof entry[0] === "string" ? entry[0] : ""))
    .join("")
    .trim();

  const romanized = sentences
    .map((entry) => {
      if (!Array.isArray(entry)) {
        return "";
      }

      const directRomanized =
        typeof entry[3] === "string"
          ? entry[3]
          : typeof entry[2] === "string"
            ? entry[2]
            : "";

      return normalizeRomanizedText(directRomanized);
    })
    .filter(Boolean)
    .join(" ")
    .trim();

  const sourceLanguage = typeof payload[2] === "string" ? payload[2] : "auto";

  return {
    translation,
    romanized,
    sourceLanguage,
  };
}

async function fetchTranslation(text: string, targetLanguage: string) {
  const endpoint =
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto` +
    `&tl=${encodeURIComponent(targetLanguage)}&dt=t&dt=rm&q=${encodeURIComponent(text)}`;

  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error(`Translation request failed with ${response.status}`);
  }

  const payload = (await response.json()) as unknown;
  return extractTranslationFromPayload(payload);
}

export async function translateText(
  input: string,
  languageCode?: string | string[],
): Promise<TranslationResult> {
  const language = getLanguageByCode(languageCode);
  const text = input.trim();
  const normalized = text.toLowerCase();

  if (!text) {
    return {
      language,
      translation: "",
      romanized: "",
      englishMeaning: "",
      sourceLanguage: "auto",
      provider: "fallback",
    };
  }

  try {
    const [targetResult, englishResult] = await Promise.all([
      fetchTranslation(text, language.code),
      fetchTranslation(text, "en"),
    ]);

    if (!targetResult.translation) {
      throw new Error("Translation response was empty");
    }

    const englishMeaning =
      englishResult.translation ||
      (targetResult.sourceLanguage === "en" ? text : "");

    return {
      language,
      translation: targetResult.translation,
      romanized:
        targetResult.romanized ||
        "Romanized text is not available for this translation.",
      englishMeaning,
      sourceLanguage: targetResult.sourceLanguage,
      provider: "live",
    };
  } catch {
    const fallback = fallbackTranslations[language.code]?.[normalized];

    if (fallback) {
      return {
        language,
        translation: fallback.translation,
        romanized: fallback.romanized,
        englishMeaning: fallback.englishMeaning,
        sourceLanguage: "fallback",
        provider: "fallback",
      };
    }

    return {
      language,
      translation:
        "Live translation is unavailable right now. Connect the device to the internet to translate any sentence.",
      romanized:
        "Romanized text will appear here for supported languages when live translation is available.",
      englishMeaning:
        "English meaning will appear here when live translation is available.",
      sourceLanguage: "auto",
      provider: "fallback",
    };
  }
}
