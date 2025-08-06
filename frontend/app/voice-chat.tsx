import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Send } from "lucide-react-native";

import { createTheme } from "../constants/theme";
import { useThemeStore } from "../store/themeStore";
import { useVoiceStore } from "../store/voiceStore";
import { voiceQuestions } from "../constants/mockData";
import { processTranscription } from "../utils/voiceUtils";

import VoiceButton from "../components/VoiceButton";
import MessageBubble from "../components/MessageBubble";
import VoiceStatusIndicator from "../components/VoiceStatus";
import Button from "../components/Button";
import Input from "../components/Input";
import Card from "../components/Card";

export default function VoiceChatScreen() {
  const router = useRouter();
  const isDark = useThemeStore((s) => s.isDark);
  const theme = createTheme(isDark);
  const refList = useRef<FlatList>(null);
  const [txt, setTxt] = useState("");

  const {
    status,
    messages,
    currentQuestionIndex,
    transcription,
    isRecording,
    hasProcessedInitialPrompt,
    resetVoiceChat,
    startRecording,
    stopRecording,
    nextQuestion,
    addMessage,
    isComplete,
  } = useVoiceStore();

  /* ---------- init ---------- */
  useEffect(resetVoiceChat, []);

  /* ---------- auto‑scroll ---------- */
  useEffect(() => {
    if (refList.current) {
      setTimeout(() => refList.current?.scrollToEnd({ animated: true }), 80);
    }
  }, [messages]);

  /* ---------- handlers ---------- */
  const onSendText = () => {
    if (!txt.trim()) return;
    addMessage(txt, true);

    const q = voiceQuestions[currentQuestionIndex];
    if (q) {
      const { isValid } = processTranscription(txt, q.field);
      if (!isValid) {
        setTxt("");
        return;
      }
      // Save answer to store
      updateCurrentShipment(currentQuestion.field, result);
      console.log('Current shipment after update (voice):', useShipmentStore.getState().currentShipment);
    }
    
    // Check if we've completed all questions
    if (isComplete()) {
      // Navigate to review screen after a short delay
      setTimeout(() => {
        router.push('/review-shipment');
      }, 1500);
    }
  };
  
  const handleSendText = () => {
    if (!textInput.trim()) return;
    
    // Add the text as a user message
    addMessage(textInput, true);
    
    // Process the text input
    const currentQuestion = voiceQuestions[currentQuestionIndex];
    if (currentQuestion) {
      const validation = processTranscription(textInput, currentQuestion.field);
      
      if (!validation.isValid) {
        // Error message will be added by processTranscription
        setTextInput('');
        return;
      }
      // Save answer to store
      updateCurrentShipment(currentQuestion.field, textInput);
      console.log('Current shipment after update (text):', useShipmentStore.getState().currentShipment);
    }
    
    setTextInput('');
    
    // Move to the next question
    setTimeout(() => {
      isComplete() ? router.push("/review-shipment") : nextQuestion();
    }, 400);
  };

  const onSkip = () => router.push("/review-shipment");

  /* ---------- progress ---------- */
  const total = voiceQuestions.length - 1;
  const idxAdj = hasProcessedInitialPrompt ? currentQuestionIndex : 0;
  const progress = hasProcessedInitialPrompt
    ? (idxAdj / total) * 100
    : (currentQuestionIndex / total) * 100;

  /* ---------- UI ---------- */
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={["bottom"]}
    >
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
      >
        {/* header */}
        <Card style={styles.header} padding="medium" elevation="small">
          <View style={styles.headerContent}>
            <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
              Voice Assistant
            </Text>
            <Text
              style={[
                styles.headerSubtitle,
                { color: theme.colors.textSecondary },
              ]}
            >
              {voiceQuestions[currentQuestionIndex]?.section ??
                "Getting Started"}
            </Text>
          </View>

          <View style={styles.progressContainer}>
            <View
              style={[
                styles.progressBar,
                { backgroundColor: theme.colors.border },
              ]}
            >
              <View
                style={[
                  styles.progressFill,
                  {
                    backgroundColor: theme.colors.ups.yellow,
                    width: `${Math.max(progress, 5)}%`,
                  },
                ]}
              />
            </View>
            <Text
              style={[
                styles.progressText,
                { color: theme.colors.textSecondary },
              ]}
            >
              {hasProcessedInitialPrompt
                ? `${Math.max(idxAdj, 1)} of ${total}`
                : "1 of 1"}
            </Text>
          </View>
        </Card>

        {/* message list */}
        <FlatList
          ref={refList}
          data={messages}
          keyExtractor={(it) => it.id}
          renderItem={({ item }) => <MessageBubble message={item} />}
          contentContainerStyle={styles.messageList}
          style={styles.messageContainer}
          showsVerticalScrollIndicator={false}
        />

        {/* live transcription overlay */}
        {isRecording && transcription !== "" && (
          <Card
            style={styles.transcriptionContainer}
            padding="medium"
            elevation="medium"
          >
            <Text
              style={[
                styles.transcriptionLabel,
                { color: theme.colors.textSecondary },
              ]}
            >
              Transcribing...
            </Text>
            <Text
              style={[styles.transcriptionText, { color: theme.colors.text }]}
            >
              {transcription}
            </Text>
          </Card>
        )}

        {/* status indicator */}
        <View style={styles.statusContainer}>
          <VoiceStatusIndicator status={status} />
        </View>

        {/* input box */}
        <Card style={styles.inputBox} padding="medium" elevation="medium">
          <View style={styles.inputRow}>
            <Input
              value={txt}
              onChangeText={setTxt}
              placeholder="Type your response..."
              style={{ flex: 1 }}
            />
            <TouchableOpacity
              style={[
                styles.sendBtn,
                { backgroundColor: theme.colors.ups.brown },
                !txt.trim() && { opacity: 0.5 },
              ]}
              disabled={!txt.trim()}
              onPress={onSendText}
            >
              <Send color={theme.colors.ups.white} size={20} />
            </TouchableOpacity>
          </View>

          <Text style={[styles.orText, { color: theme.colors.textSecondary }]}>
            or hold to speak
          </Text>

          <VoiceButton
            status={status}
            onPress={startRecording}
            onRelease={stopRecording}
            size={70}
          />
        </Card>

        {/* footer */}
        <View style={styles.footer}>
          <Button
            title={isComplete() ? "Review Shipment" : "Skip to Review"}
            variant="outline"
            onPress={onSkip}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* ---------- styles ---------- */
const styles = StyleSheet.create({
  container: { flex: 1 },
  keyboardContainer: { flex: 1 },

  header: { margin: 16, marginBottom: 8 },
  headerContent: { marginBottom: 16 },
  headerTitle: { fontSize: 20, fontWeight: "700" },
  headerSubtitle: { fontSize: 14, marginTop: 4 },

  progressContainer: { flexDirection: "row", alignItems: "center", gap: 12 },
  progressBar: { flex: 1, height: 6, borderRadius: 3, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 3 },
  progressText: { fontSize: 12, fontWeight: "600" },

  messageContainer: { flex: 1 },
  messageList: { padding: 16, paddingBottom: 24 },

  transcriptionContainer: { margin: 16, marginBottom: 8 },
  transcriptionLabel: { fontSize: 12, fontWeight: "600", marginBottom: 8 },
  transcriptionText: { fontSize: 16, fontStyle: "italic" },

  statusContainer: { alignItems: "center", marginBottom: 16 },

  inputBox: { margin: 16, marginTop: 0, alignItems: "center" },
  inputRow: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  sendBtn: {
    borderRadius: 12,
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  orText: { fontSize: 14, marginBottom: 16, fontWeight: "500" },

  footer: { padding: 16, paddingTop: 0 },
});
