import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { getCourse } from "@/lib/course";
import { getLanguageByCode } from "@/lib/storage";

export default function Quiz() {
  const params = useLocalSearchParams<{
    language?: string;
    name?: string;
  }>();
  const language = getLanguageByCode(params.language);
  const course = getCourse(params.language);
  const questions = useMemo(
    () => course.stages.slice(0, 10).flatMap((stage) => stage.quizQuestions.slice(0, 1)),
    [course.stages],
  );
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");
  const [answered, setAnswered] = useState(false);
  const [hearts, setHearts] = useState(5);

  const question = questions[index];
  const progress = ((index + (answered ? 1 : 0)) / questions.length) * 100;

  const handleAnswer = (option: string) => {
    if (answered) {
      return;
    }

    setSelected(option);
    setAnswered(true);

    if (option === question.answer) {
      setScore((value) => value + 1);
      return;
    }

    setHearts((value) => Math.max(0, value - 1));
  };

  const continueQuiz = () => {
    if (index + 1 < questions.length) {
      setIndex((value) => value + 1);
      setSelected("");
      setAnswered(false);
      return;
    }

    router.push({
      pathname: "/result",
      params: {
        ...params,
        score,
        total: questions.length,
      },
    });
  };

  return (
    <LinearGradient colors={["#240046", "#5a189a", "#7b2cbf"]} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaText}>{language.name} quiz</Text>
            <Text style={styles.metaText}>💜 {hearts}</Text>
            <Text style={styles.metaText}>
              {index + 1}/{questions.length}
            </Text>
          </View>

          <Text style={styles.question}>{question.prompt}</Text>

          {question.choices.map((option) => {
            const correct = answered && option === question.answer;
            const wrong = answered && selected === option && option !== question.answer;

            return (
              <TouchableOpacity
                key={option}
                style={[styles.option, correct && styles.correct, wrong && styles.wrong]}
                onPress={() => handleAnswer(option)}
              >
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            );
          })}

          {answered ? (
            <Text style={styles.feedback}>
              {selected === question.answer ? "Correct! Tiny XP fireworks." : `Answer: ${question.answer}`}
            </Text>
          ) : (
            <Text style={styles.hint}>Hint: {question.hint}</Text>
          )}

          <TouchableOpacity
            style={[styles.button, !answered && styles.disabledButton]}
            onPress={continueQuiz}
          >
            <Text style={styles.buttonText}>Continue</Text>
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
    padding: 20,
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 30,
    padding: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  progressTrack: {
    height: 12,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.14)",
    overflow: "hidden",
    marginBottom: 16,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#7CFC98",
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 18,
  },
  metaText: {
    color: "#f0d3ff",
    fontWeight: "800",
  },
  question: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "800",
    lineHeight: 32,
    marginBottom: 18,
  },
  option: {
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 16,
    marginBottom: 10,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.16)",
  },
  correct: {
    borderColor: "#7CFC98",
    backgroundColor: "rgba(124,252,152,0.18)",
  },
  wrong: {
    borderColor: "#ff6b9d",
    backgroundColor: "rgba(255,107,157,0.18)",
  },
  optionText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  hint: {
    color: "#ead7ff",
    lineHeight: 22,
    marginTop: 8,
  },
  feedback: {
    color: "#ffffff",
    fontWeight: "800",
    lineHeight: 22,
    marginTop: 8,
  },
  button: {
    backgroundColor: "#f0d3ff",
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 18,
  },
  disabledButton: {
    opacity: 0.45,
  },
  buttonText: {
    color: "#4a0d67",
    fontWeight: "800",
    fontSize: 16,
  },
});
