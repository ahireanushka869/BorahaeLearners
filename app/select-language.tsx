import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import FloatingHearts from "@/components/FloatingHearts";
import { LANGUAGES } from "@/lib/storage";

export default function SelectLanguageScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    name?: string;
    age?: string;
    email?: string;
    phone?: string;
  }>();

  const chooseLanguage = (languageCode: string) => {
    router.push({
      pathname: "/home",
      params: {
        ...params,
        language: languageCode,
      },
    });
  };

  return (
    <LinearGradient colors={["#240046", "#5a189a", "#9d4edd"]} style={styles.gradient}>
      <FloatingHearts />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Choose your language</Text>
          <Text style={styles.subtitle}>
            Pick the language you want to chat in or study through lessons.
          </Text>

          <View style={styles.grid}>
            {LANGUAGES.map((language) => (
              <TouchableOpacity
                key={language.code}
                style={[styles.card, { borderColor: language.accent }]}
                onPress={() => chooseLanguage(language.code)}
              >
                <Text style={styles.languageName}>{language.name}</Text>
                <Text style={styles.nativeName}>{language.nativeName}</Text>
                <Text style={[styles.badge, { color: language.accent }]}>
                  {language.romanizationLabel}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safeArea: { flex: 1 },
  content: {
    padding: 24,
    paddingBottom: 36,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 10,
  },
  subtitle: {
    color: "#f0e6ff",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 22,
  },
  grid: {
    gap: 14,
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 22,
    borderWidth: 2,
    padding: 18,
  },
  languageName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 4,
  },
  nativeName: {
    fontSize: 15,
    color: "#ead7ff",
    marginBottom: 12,
  },
  badge: {
    fontSize: 13,
    fontWeight: "700",
  },
});
