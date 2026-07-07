import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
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
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [combo, setCombo] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [flippedExample, setFlippedExample] = useState("");

  const stageIndex = course.stages.findIndex((item) => item.id === stage.id);
  const nextStage = course.stages[stageIndex + 1];
  const currentQuestion = stage.quizQuestions[questionIndex];
  const progress = useMemo(
    () => ((questionIndex + (answered ? 1 : 0)) / stage.quizQuestions.length) * 100,
    [answered, questionIndex, stage.quizQuestions.length],
  );
  const completed = questionIndex === stage.quizQuestions.length - 1 && answered;
  const isCorrect = answered && selectedChoice === currentQuestion.answer;
  const earnedXp = score * 5 + (completed ? stage.xp : 0);

  const chooseAnswer = (choice: string) => {
    if (answered) {
      return;
    }

    setSelectedChoice(choice);
    setAnswered(true);

    if (choice === currentQuestion.answer) {
      setScore((value) => value + 1);
      setCombo((value) => value + 1);
      return;
    }

    setHearts((value) => Math.max(0, value - 1));
    setCombo(0);
  };

  const continueQuiz = () => {
    if (!answered) {
      return;
    }

    if (questionIndex + 1 < stage.quizQuestions.length) {
      setQuestionIndex((value) => value + 1);
      setSelectedChoice("");
      setAnswered(false);
      setShowHint(false);
    }
  };

  const openNextLesson = () => {
    if (!nextStage) {
      router.replace({
        pathname: "/learn",
        params,
      });
      return;
    }

    router.replace({
      pathname: "/lesson",
      params: {
        ...params,
        stage: nextStage.id,
      },
    });
  };

  return (
    <LinearGradient colors={["#240046", "#5a189a", "#7b2cbf"]} style={styles.gradient}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backText}>Back to path</Text>
          </TouchableOpacity>

          <View style={styles.heroCard}>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.stepText}>{stage.step}</Text>
              <Text style={styles.stepText}>💜 {hearts} hearts</Text>
              <Text style={styles.stepText}>🔥 {combo} combo</Text>
            </View>
            <Text style={styles.title}>{stage.lessonTitle}</Text>
            <Text style={styles.subtitle}>
              {stage.unitTitle} · {language.name} · {stage.skill}
            </Text>
          </View>

          <View style={styles.lessonPanel}>
            <Text style={styles.sectionTitle}>Mini lesson</Text>
            <Text style={styles.lessonSubheading}>{stage.lessonIntro}</Text>

            <View style={styles.lessonNotesCard}>
              <Text style={styles.lessonNotesTitle}>Power notes</Text>
              {stage.notes.map((note) => (
                <Text key={note} style={styles.noteLine}>
                  {`\u2022 ${note}`}
                </Text>
              ))}
            </View>

            <Text style={styles.examplesTitle}>Tap-to-flip examples</Text>
            {stage.examples.map((example) => {
              const isFlipped = flippedExample === example.label;

              return (
                <TouchableOpacity
                  key={`${example.label}-${example.value}`}
                  style={styles.exampleCard}
                  onPress={() => setFlippedExample(isFlipped ? "" : example.label)}
                >
                  <Text style={styles.exampleLabel}>{example.label}</Text>
                  <Text style={styles.exampleValue}>
                    {isFlipped ? example.meaning : example.value}
                  </Text>
                  <Text style={styles.exampleMeaning}>
                    {isFlipped ? "Tap again to show pronunciation." : "Tap to reveal meaning."}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.practicePanel}>
            <View style={styles.practiceHeader}>
              <Text style={styles.sectionTitle}>Quiz round</Text>
              <Text style={styles.questionCount}>
                {questionIndex + 1}/{stage.quizQuestions.length}
              </Text>
            </View>
            <Text style={styles.challengePrompt}>{currentQuestion.prompt}</Text>

            {currentQuestion.choices.map((choice) => {
              const selected = selectedChoice === choice;
              const correctChoice = answered && choice === currentQuestion.answer;
              const wrongChoice = answered && selected && choice !== currentQuestion.answer;

              return (
                <TouchableOpacity
                  key={choice}
                  style={[
                    styles.choiceCard,
                    selected && styles.choiceCardSelected,
                    correctChoice && styles.correctChoice,
                    wrongChoice && styles.wrongChoice,
                  ]}
                  onPress={() => chooseAnswer(choice)}
                >
                  <Text style={styles.choiceText}>{choice}</Text>
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity style={styles.hintButton} onPress={() => setShowHint((value) => !value)}>
              <Text style={styles.hintButtonText}>{showHint ? "Hide hint" : "Need a hint?"}</Text>
            </TouchableOpacity>

            {showHint ? <Text style={styles.hintText}>💡 {currentQuestion.hint}</Text> : null}

            {answered ? (
              <View style={[styles.feedbackCard, isCorrect ? styles.correctFeedback : styles.wrongFeedback]}>
                <Text style={styles.feedbackTitle}>{isCorrect ? "Nice! +5 XP" : "Not quite — try the pattern again"}</Text>
                <Text style={styles.feedbackText}>
                  {isCorrect ? "That one landed. Tiny owl claps from the rafters." : `Correct answer: ${currentQuestion.answer}`}
                </Text>
              </View>
            ) : null}

            {completed ? (
              <TouchableOpacity style={styles.primaryButton} onPress={openNextLesson}>
                <Text style={styles.primaryButtonText}>
                  Finish: {score}/{stage.quizQuestions.length} · +{earnedXp} XP
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={[styles.primaryButton, !answered && styles.disabledButton]}
                onPress={continueQuiz}
              >
                <Text style={styles.primaryButtonText}>Continue</Text>
              </TouchableOpacity>
            )}
          </View>

          {nextStage ? (
            <TouchableOpacity style={styles.nextStageCard} onPress={openNextLesson}>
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
  progressTrack: {
    height: 12,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 999,
    overflow: "hidden",
    marginBottom: 14,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#7CFC98",
    borderRadius: 999,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 8,
  },
  stepText: {
    color: "#f0d3ff",
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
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
    fontSize: 24,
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
  practiceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  questionCount: {
    color: "#f0d3ff",
    fontWeight: "800",
  },
  challengePrompt: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "800",
    lineHeight: 28,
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
  correctChoice: {
    borderColor: "#7CFC98",
    backgroundColor: "rgba(124,252,152,0.18)",
  },
  wrongChoice: {
    borderColor: "#ff6b9d",
    backgroundColor: "rgba(255,107,157,0.18)",
  },
  choiceText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  hintButton: {
    alignSelf: "flex-start",
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  hintButtonText: {
    color: "#f0d3ff",
    fontWeight: "800",
  },
  hintText: {
    color: "#ffffff",
    lineHeight: 22,
    marginBottom: 10,
  },
  feedbackCard: {
    borderRadius: 20,
    padding: 16,
    marginTop: 6,
    marginBottom: 12,
  },
  correctFeedback: {
    backgroundColor: "rgba(124,252,152,0.18)",
  },
  wrongFeedback: {
    backgroundColor: "rgba(255,107,157,0.18)",
  },
  feedbackTitle: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 4,
  },
  feedbackText: {
    color: "#ead7ff",
    lineHeight: 21,
  },
  primaryButton: {
    marginTop: 10,
    backgroundColor: "#f0d3ff",
    borderRadius: 20,
    paddingVertical: 15,
    alignItems: "center",
  },
  disabledButton: {
    opacity: 0.45,
  },
  primaryButtonText: {
    color: "#4a0d67",
    fontSize: 16,
    fontWeight: "800",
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
