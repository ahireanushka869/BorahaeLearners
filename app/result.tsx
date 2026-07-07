import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Result() {
  const params = useLocalSearchParams<{
    score?: string;
    total?: string;
    language?: string;
    name?: string;
  }>();
  const score = Number(params.score ?? 0);
  const total = Number(params.total ?? 10);
  const percent = Math.round((score / total) * 100);

  return (
    <LinearGradient colors={["#240046", "#5a189a", "#7b2cbf"]} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.badge}>{percent >= 80 ? "🏆" : percent >= 50 ? "✨" : "💪"}</Text>
          <Text style={styles.title}>Quiz complete</Text>
          <Text style={styles.score}>
            {score}/{total} correct
          </Text>
          <Text style={styles.copy}>
            {percent >= 80
              ? "Strong work. The little owl would be suspiciously proud."
              : "Good practice. Review one lesson, then run it back."}
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() =>
              router.push({
                pathname: "/learn",
                params,
              })
            }
          >
            <Text style={styles.primaryButtonText}>Back to yearly path</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() =>
              router.push({
                pathname: "/quiz",
                params,
              })
            }
          >
            <Text style={styles.secondaryButtonText}>Try quiz again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 30,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  badge: {
    fontSize: 58,
    marginBottom: 8,
  },
  title: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "800",
  },
  score: {
    color: "#f0d3ff",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 10,
  },
  copy: {
    color: "#ead7ff",
    textAlign: "center",
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 20,
  },
  primaryButton: {
    alignSelf: "stretch",
    backgroundColor: "#f0d3ff",
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#4a0d67",
    fontWeight: "800",
    fontSize: 16,
  },
  secondaryButton: {
    alignSelf: "stretch",
    marginTop: 12,
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
  },
  secondaryButtonText: {
    color: "#ffffff",
    fontWeight: "800",
    fontSize: 16,
  },
});
