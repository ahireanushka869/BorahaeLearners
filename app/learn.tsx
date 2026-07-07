import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { getCourse } from "@/lib/course";
import { getLanguageByCode } from "@/lib/storage";

export default function LearnScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    name?: string;
    language?: string;
    age?: string;
    email?: string;
    phone?: string;
  }>();
  const learnerName = params.name || "Learner";
  const language = getLanguageByCode(params.language);
  const course = getCourse(params.language);

  const [xp] = useState(45);
  const [hearts] = useState(5);
  const [streak] = useState(4);
  const [gems] = useState(120);

  return (
    <LinearGradient colors={["#240046", "#5a189a", "#7b2cbf"]} style={styles.gradient}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.heroCard}>
            <Text style={styles.title}>Hi {learnerName}, let&apos;s learn {language.name} properly.</Text>
            <Text style={styles.subtitle}>{course.hero}</Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{xp}</Text>
              <Text style={styles.statLabel}>XP</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{hearts}</Text>
              <Text style={styles.statLabel}>Hearts</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{streak}</Text>
              <Text style={styles.statLabel}>Streak</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{gems}</Text>
              <Text style={styles.statLabel}>Gems</Text>
            </View>
          </View>

          <View style={styles.pathCard}>
            <Text style={styles.sectionTitle}>1-year learning path</Text>
            <Text style={styles.sectionCopy}>
              This is a full {course.totalDays}-day plan with weekly checkpoints, tap-to-flip
              examples, hearts, hints, XP, and quick quiz rounds.
            </Text>

            <View style={styles.pathColumn}>
              {course.stages.map((stage, index) => (
                <TouchableOpacity
                  key={stage.id}
                  style={[styles.pathNode, index % 2 === 1 && styles.shiftedNode]}
                  onPress={() =>
                    router.push({
                      pathname: "/lesson",
                      params: {
                        ...params,
                        stage: stage.id,
                      },
                    })
                  }
                >
                  <Text style={styles.pathNodeStep}>{stage.step}</Text>
                  <Text style={styles.pathNodeTitle}>{stage.title}</Text>
                  <Text style={styles.pathNodeSubtitle}>{stage.subtitle}</Text>
                  <Text style={styles.pathNodeMeta}>
                    Week {stage.week} · Day {stage.day} · +{stage.xp} XP
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.questCard}>
            <Text style={styles.sectionTitle}>Today&apos;s focus</Text>
            <Text style={styles.questText}>Finish 1 lesson room from the path</Text>
            <Text style={styles.questText}>Keep all 5 hearts through the quiz round</Text>
            <Text style={styles.questText}>Tap every example card before answering</Text>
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
    padding: 20,
    gap: 18,
  },
  heroCard: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 28,
    padding: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  title: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "800",
    lineHeight: 38,
  },
  subtitle: {
    marginTop: 10,
    color: "#ead7ff",
    fontSize: 16,
    lineHeight: 24,
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  statCard: {
    flexGrow: 1,
    minWidth: "22%",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 22,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  statValue: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "800",
  },
  statLabel: {
    marginTop: 4,
    color: "#ead7ff",
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  pathCard: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 28,
    padding: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  sectionTitle: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "800",
  },
  sectionCopy: {
    color: "#ead7ff",
    marginTop: 6,
    marginBottom: 18,
    lineHeight: 22,
  },
  pathColumn: {
    gap: 14,
  },
  pathNode: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 24,
    padding: 18,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.16)",
  },
  shiftedNode: {
    marginLeft: 28,
  },
  pathNodeStep: {
    color: "#f0d3ff",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 6,
    textTransform: "uppercase",
  },
  pathNodeTitle: {
    color: "#ffffff",
    fontSize: 19,
    fontWeight: "800",
    marginBottom: 4,
  },
  pathNodeSubtitle: {
    color: "#ead7ff",
    lineHeight: 22,
    marginBottom: 8,
  },
  pathNodeMeta: {
    color: "#f0d3ff",
    fontWeight: "800",
  },
  questCard: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 28,
    padding: 22,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  questText: {
    marginTop: 10,
    color: "#ead7ff",
    lineHeight: 22,
  },
});
