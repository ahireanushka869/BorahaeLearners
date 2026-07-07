import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import FloatingHearts from "@/components/FloatingHearts";
import { getLanguageByCode } from "@/lib/storage";

export default function HomeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    name?: string;
    age?: string;
    email?: string;
    phone?: string;
    language?: string;
  }>();
  const language = getLanguageByCode(params.language);
  const learnerName = params.name || "Learner";

  return (
    <LinearGradient colors={["#240046", "#5a189a", "#7b2cbf"]} style={styles.gradient}>
      <FloatingHearts />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.card}>
          <Text style={styles.title}>Hi {learnerName}, ready for the {language.name} journey?</Text>
          <Text style={styles.subtitle}>Choose how you want to grow today.</Text>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Your setup</Text>
            <Text style={styles.summaryText}>Language: {language.name}</Text>
            <Text style={styles.summaryText}>Email: {params.email || "Not added"}</Text>
          </View>

          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={() =>
              router.push({
                pathname: "/chat",
                params,
              })
            }
          >
            <Text style={styles.primaryText}>Chat and translate</Text>
            <Text style={styles.helperText}>
              Type any sentence and get translation plus romanized support.
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.secondaryButton]}
            onPress={() =>
              router.push({
                pathname: "/learn",
                params,
              })
            }
          >
            <Text style={styles.secondaryText}>Structured learning path</Text>
            <Text style={styles.secondaryHelper}>
              Study sounds, words, sentences, and grammar in a game-like course.
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.quizButton]}
            onPress={() =>
              router.push({
                pathname: "/quiz",
                params,
              })
            }
          >
            <Text style={styles.secondaryText}>Mock Test</Text>
            <Text style={styles.secondaryHelper}>
              Check today&apos;s learning with quick questions, hints, and instant feedback.
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safeArea: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  card: {
    backgroundColor: "rgba(82, 1, 1, 0.12)",
    borderRadius: 30,
    padding: 24,
    gap: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#ffffff",
    lineHeight: 38,
  },
  subtitle: {
    color: "#ead7ff",
    fontSize: 18,
    fontWeight: "600",
  },
  summaryCard: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 20,
    padding: 16,
  },
  summaryTitle: {
    color: "#f3d9ff",
    fontWeight: "700",
    marginBottom: 8,
  },
  summaryText: {
    color: "#efe7ff",
    marginBottom: 4,
  },
  button: {
    borderRadius: 24,
    padding: 18,
  },
  primaryButton: {
    backgroundColor: "#f0d3ff",
  },
  secondaryButton: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  quizButton: {
    backgroundColor: "rgba(124,252,152,0.14)",
    borderWidth: 1,
    borderColor: "rgba(124,252,152,0.28)",
  },
  primaryText: {
    color: "#4a0d67",
    fontSize: 19,
    fontWeight: "800",
    marginBottom: 6,
  },
  helperText: {
    color: "#6a1b9a",
    lineHeight: 21,
  },
  secondaryText: {
    color: "#ffffff",
    fontSize: 19,
    fontWeight: "800",
    marginBottom: 6,
  },
  secondaryHelper: {
    color: "#ead7ff",
    lineHeight: 21,
  },
});
