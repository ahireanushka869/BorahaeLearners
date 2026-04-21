import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import FloatingHearts from "@/components/FloatingHearts";

export default function OnboardingScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const continueFlow = () => {
    if (!name.trim() || !age.trim() || !email.trim() || !phone.trim()) {
      Alert.alert("Missing details", "Please complete all the fields before continuing.");
      return;
    }

    if (!email.includes("@")) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }

    router.push({
      pathname: "/select-language",
      params: {
        name: name.trim(),
        age: age.trim(),
        email: email.trim(),
        phone: phone.trim(),
      },
    });
  };

  return (
    <LinearGradient colors={["#240046", "#5a189a", "#9d4edd"]} style={styles.gradient}>
      <FloatingHearts />
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.flex}
        >
          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.panel}>
              <Text style={styles.title}>User details</Text>
              <Text style={styles.subtitle}>
                Add your details and we will carry them through the app flow without
                saving them for now.
              </Text>

              <TextInput
                placeholder="Full name"
                placeholderTextColor="#d9c2f1"
                style={styles.input}
                value={name}
                onChangeText={setName}
              />
              <TextInput
                placeholder="Age"
                placeholderTextColor="#d9c2f1"
                keyboardType="number-pad"
                style={styles.input}
                value={age}
                onChangeText={setAge}
              />
              <TextInput
                placeholder="Email"
                placeholderTextColor="#d9c2f1"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
              />
              <TextInput
                placeholder="Phone number"
                placeholderTextColor="#d9c2f1"
                keyboardType="phone-pad"
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
              />

              <View style={styles.infoCard}>
                <Text style={styles.infoTitle}>Temporary flow</Text>
                <Text style={styles.infoCopy}>
                  We are skipping database storage for now and passing your details to
                  the next screens directly.
                </Text>
              </View>

              <TouchableOpacity style={styles.button} onPress={continueFlow}>
                <Text style={styles.buttonText}>Continue</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safeArea: { flex: 1 },
  flex: { flex: 1 },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },
  panel: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 30,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    gap: 14,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#ffffff",
  },
  subtitle: {
    color: "#f0e6ff",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 6,
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 16,
    paddingVertical: 15,
    fontSize: 16,
    color: "#ffffff",
  },
  infoCard: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    marginTop: 4,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#f0d3ff",
    marginBottom: 6,
  },
  infoCopy: {
    color: "#efe7ff",
    lineHeight: 22,
  },
  button: {
    backgroundColor: "#f0d3ff",
    borderRadius: 999,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#4a0d67",
    fontSize: 16,
    fontWeight: "800",
  },
});
