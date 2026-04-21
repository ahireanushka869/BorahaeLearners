import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const questions = [
  {
    question: "What does 안녕하세요 mean?",
    options: ["Bye", "Hello", "Thanks"],
    answer: "Hello",
  },
  {
    question: "감사합니다 means?",
    options: ["Sorry", "Thank you", "Love"],
    answer: "Thank you",
  },
  {
    question: "하나 means?",
    options: ["1", "2", "3"],
    answer: "1",
  },
  {
    question: "네 means?",
    options: ["No", "Yes", "Hello"],
    answer: "Yes",
  },
];

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (option: string) => {
    if (option === questions[index].answer) {
      setScore(score + 1);
    }

    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      router.push({
        pathname: "/result",
        params: { score },
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{questions[index].question}</Text>

      {questions[index].options.map((opt, i) => (
        <TouchableOpacity
          key={i}
          style={styles.option}
          onPress={() => handleAnswer(opt)}
        >
          <Text>{opt}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  question: { fontSize: 22, marginBottom: 20 },
  option: {
    backgroundColor: "#eee",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },
});
