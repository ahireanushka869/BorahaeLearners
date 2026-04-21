import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { getCourse, getLessonStage } from "@/lib/course";
import { getLanguageByCode } from "@/lib/storage";

export default function LessonScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    name?: string;
    language?: string;
    stage?: string;
  }>();
  const language = getLanguageByCode(params.language);
  const stage = getLessonStage(params.language, params.stage);
  const course = getCourse(params.language);
  const [selectedChoice, setSelectedChoice] = useState("");
  const [feedback, setFeedback] = useState("");

  const stageIndex = course.stages.findIndex((item) => item.id === stage.id);
  const nextStage = course.stages[stageIndex + 1];

  const checkAnswer = () => {
    if (!selectedChoice) {
      return;
    }

    if (selectedChoice === stage.answer) {
      setFeedback(`Correct. You completed ${stage.title} and earned +${stage.xp} XP.`);
      return;
    }

    setFeedback("Not quite. Review the notes and examples, then try again.");
  };

  return (
    <LinearGradient colors={["#240046", "#5a189a", "#7b2cbf"]} style={styles.gradient}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backText}>Back to path</Text>
          </TouchableOpacity>

          <View style={styles.heroCard}>
            <Text style={styles.stepText}>{stage.step}</Text>
            <Text style={styles.title}>{stage.lessonTitle}</Text>
            <Text style={styles.subtitle}>
              {language.name} lesson room: focus only on {stage.title.toLowerCase()} here.
            </Text>
          </View>

          <View style={styles.lessonPanel}>
            <Text style={styles.sectionTitle}>Lesson</Text>
            <Text style={styles.lessonSubheading}>{stage.lessonIntro}</Text>

            <View style={styles.lessonNotesCard}>
              <Text style={styles.lessonNotesTitle}>What to notice</Text>
              {stage.notes.map((note) => (
                <Text key={note} style={styles.noteLine}>
                  {`\u2022 ${note}`}
                </Text>
              ))}
            </View>

            <Text style={styles.examplesTitle}>Examples</Text>
            {stage.examples.map((example) => (
              <View key={`${example.label}-${example.value}`} style={styles.exampleCard}>
                <Text style={styles.exampleLabel}>{example.label}</Text>
                <Text style={styles.exampleValue}>{example.value}</Text>
                <Text style={styles.exampleMeaning}>{example.meaning}</Text>
              </View>
            ))}
          </View>

          <View style={styles.practicePanel}>
            <Text style={styles.sectionTitle}>Quick check</Text>
            <Text style={styles.challengePrompt}>{stage.challengePrompt}</Text>

            {stage.choices.map((choice) => (
              <TouchableOpacity
                key={choice}
                style={[
                  styles.choiceCard,
                  selectedChoice === choice && styles.choiceCardSelected,
                ]}
                onPress={() => setSelectedChoice(choice)}
              >
                <Text style={styles.choiceText}>{choice}</Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity style={styles.primaryButton} onPress={checkAnswer}>
              <Text style={styles.primaryButtonText}>Check answer</Text>
            </TouchableOpacity>

            {feedback ? <Text style={styles.feedback}>{feedback}</Text> : null}
          </View>

          {nextStage ? (
            <TouchableOpacity
              style={styles.nextStageCard}
              onPress={() =>
                router.replace({
                  pathname: "/lesson",
                  params: {
                    ...params,
                    stage: nextStage.id,
                  },
                })
              }
            >
              <Text style={styles.nextStageLabel}>Next lesson</Text>
              <Text style={styles.nextStageTitle}>{nextStage.title}</Text>
              <Text style={styles.nextStageSubtitle}>{nextStage.subtitle}</Text>
            </TouchableOpacity>
          ) : null}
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
  backButton: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  backText: {
    color: "#ffffff",
    fontWeight: "700",
  },
  heroCard: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 28,
    padding: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  stepText: {
    color: "#f0d3ff",
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    marginBottom: 8,
  },
  title: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "800",
    lineHeight: 36,
  },
  subtitle: {
    marginTop: 10,
    color: "#ead7ff",
    fontSize: 16,
    lineHeight: 24,
  },
  lessonPanel: {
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
  lessonSubheading: {
    marginTop: 6,
    color: "#ead7ff",
    marginBottom: 16,
    lineHeight: 22,
  },
  lessonNotesCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
  },
  lessonNotesTitle: {
    color: "#f0d3ff",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 10,
  },
  noteLine: {
    color: "#ffffff",
    lineHeight: 22,
    marginBottom: 6,
  },
  examplesTitle: {
    color: "#f0d3ff",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 12,
  },
  exampleCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: 16,
    marginBottom: 10,
  },
  exampleLabel: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "800",
  },
  exampleValue: {
    color: "#f0d3ff",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 4,
  },
  exampleMeaning: {
    color: "#ead7ff",
    marginTop: 6,
    lineHeight: 20,
  },
  practicePanel: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 28,
    padding: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  challengePrompt: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 26,
    marginTop: 10,
    marginBottom: 14,
  },
  choiceCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.16)",
    padding: 16,
    marginBottom: 10,
  },
  choiceCardSelected: {
    borderColor: "#f0d3ff",
    backgroundColor: "rgba(240,211,255,0.22)",
  },
  choiceText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  primaryButton: {
    marginTop: 10,
    backgroundColor: "#f0d3ff",
    borderRadius: 20,
    paddingVertical: 15,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#4a0d67",
    fontSize: 16,
    fontWeight: "800",
  },
  feedback: {
    marginTop: 14,
    color: "#ffffff",
    lineHeight: 22,
    fontWeight: "600",
  },
  nextStageCard: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 28,
    padding: 22,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  nextStageLabel: {
    color: "#f0d3ff",
    fontWeight: "800",
    textTransform: "uppercase",
    marginBottom: 8,
  },
  nextStageTitle: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 6,
  },
  nextStageSubtitle: {
    color: "#ead7ff",
    lineHeight: 22,
  },
});
