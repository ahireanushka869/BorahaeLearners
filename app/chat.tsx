import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import FloatingHearts from "@/components/FloatingHearts";
import { getLanguageByCode, LanguageOption } from "@/lib/storage";
import { translateText } from "@/lib/translations";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  translation?: string;
  romanized?: string;
  englishMeaning?: string;
  provider?: string;
};

export default function ChatScreen() {
  const params = useLocalSearchParams<{
    name?: string;
    language?: string;
  }>();
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList<ChatMessage>>(null);
  const [message, setMessage] = useState("");
  const [language, setLanguage] = useState<LanguageOption>(getLanguageByCode(params.language));
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const chosenLanguage = getLanguageByCode(params.language);
    setLanguage(chosenLanguage);
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        text: `Hi ${params.name || "Learner"}, send any word or full sentence and I will translate it into ${chosenLanguage.name} with ${chosenLanguage.romanizationLabel.toLowerCase()}.`,
      },
    ]);
  }, [params.language, params.name]);

  useEffect(() => {
    const timer = setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 80);

    return () => clearTimeout(timer);
  }, [messages]);

  const handleSend = async () => {
    if (!message.trim() || isLoading) {
      return;
    }

    const input = message.trim();
    const userMessageId = `user-${Date.now()}`;
    const assistantMessageId = `assistant-${Date.now() + 1}`;

    setMessages((current) => [
      ...current,
      {
        id: userMessageId,
        role: "user",
        text: input,
      },
    ]);
    setMessage("");
    setIsLoading(true);

    try {
      const result = await translateText(input, language.code);

      setMessages((current) => [
        ...current,
        {
          id: assistantMessageId,
          role: "assistant",
          text:
            result.provider === "live"
              ? "Here is your full translation."
              : "This is the best available result right now.",
          translation: result.translation,
          romanized: result.romanized,
          englishMeaning: result.englishMeaning,
          provider: result.provider,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LinearGradient colors={["#2b0a3d", "#5a189a", "#7b2cbf"]} style={styles.gradient}>
      <FloatingHearts />
      <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 24}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Chat and Translate</Text>
            <Text style={styles.subtitle}>
              Translating into {language.name} with {language.romanizationLabel.toLowerCase()}
            </Text>
          </View>

          <FlatList
            ref={listRef}
            data={messages}
            keyExtractor={(item) => item.id}
            contentContainerStyle={[
              styles.chatList,
              { paddingBottom: Math.max(20, insets.bottom + 12) },
            ]}
            keyboardShouldPersistTaps="handled"
            onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.bubble,
                  item.role === "user" ? styles.userBubble : styles.assistantBubble,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    item.role === "user" && styles.userMessageText,
                  ]}
                >
                  {item.text}
                </Text>
                {item.translation ? <Text style={styles.translation}>{item.translation}</Text> : null}
                {item.romanized ? (
                  <Text style={styles.romanized}>
                    {language.romanizationLabel}: {item.romanized}
                  </Text>
                ) : null}
                {item.englishMeaning ? (
                  <Text style={styles.meaning}>Meaning: {item.englishMeaning}</Text>
                ) : null}
                {item.provider === "fallback" ? (
                  <Text style={styles.metaText}>Live translation is currently unavailable.</Text>
                ) : null}
              </View>
            )}
          />

          <View style={[styles.inputShell, { paddingBottom: Math.max(12, insets.bottom) }]}>
            <View style={styles.inputRow}>
              <TextInput
                value={message}
                onChangeText={setMessage}
                placeholder={`Message in English for ${language.name}`}
                placeholderTextColor="#c9b5e6"
                style={styles.input}
                multiline
                textAlignVertical="top"
              />
              <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
                <Text style={styles.sendText}>{isLoading ? "..." : "Send"}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safeArea: { flex: 1 },
  flex: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#ffffff",
  },
  subtitle: {
    marginTop: 6,
    color: "#ead7ff",
    fontSize: 15,
  },
  chatList: {
    paddingHorizontal: 20,
    paddingTop: 10,
    gap: 12,
  },
  bubble: {
    borderRadius: 22,
    padding: 16,
  },
  userBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#f0d3ff",
    maxWidth: "80%",
  },
  assistantBubble: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.12)",
    maxWidth: "88%",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  messageText: {
    color: "#ffffff",
    lineHeight: 22,
  },
  userMessageText: {
    color: "#4a0d67",
  },
  translation: {
    marginTop: 10,
    fontSize: 20,
    fontWeight: "800",
    color: "#ffffff",
  },
  romanized: {
    marginTop: 8,
    color: "#ead7ff",
    fontStyle: "italic",
  },
  meaning: {
    marginTop: 8,
    color: "#f8dfff",
    fontWeight: "700",
  },
  metaText: {
    marginTop: 8,
    color: "#ffcad4",
    fontSize: 12,
  },
  inputShell: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 10,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    padding: 10,
  },
  input: {
    flex: 1,
    color: "#ffffff",
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 12,
    minHeight: 48,
    maxHeight: 120,
  },
  sendButton: {
    backgroundColor: "#f0d3ff",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  sendText: {
    color: "#4a0d67",
    fontWeight: "800",
  },
});
