import { create } from "zustand";
import { Message, VoiceStatus } from "../types/shipment";
import { voiceQuestions } from "../constants/mockData";
import {
  startListening,
  stopListening,
  processTranscription,
} from "../utils/voiceUtils";

interface VoiceState {
  status: VoiceStatus;
  messages: Message[];
  currentQuestionIndex: number;
  transcription: string;
  isRecording: boolean;
  missingFields: string[];
  hasProcessedInitialPrompt: boolean;

  /* actions */
  setStatus: (s: VoiceStatus) => void;
  addMessage: (txt: string, user: boolean) => void;
  setTranscription: (txt: string) => void;
  nextQuestion: () => void;
  resetVoiceChat: () => void;
  startRecording: () => void;
  stopRecording: () => Promise<void>;
  getCurrentQuestion: () => string;
  isComplete: () => boolean;
  setMissingFields: (f: string[]) => void;
  setHasProcessedInitialPrompt: (b: boolean) => void;
  skipToMissingFields: () => void;
  addValidationError: (msg: string) => void;
}

export const useVoiceStore = create<VoiceState>((set, get) => ({
  /* ------- state ------- */
  status: VoiceStatus.IDLE,
  messages: [],
  currentQuestionIndex: 0,
  transcription: "",
  isRecording: false,
  missingFields: [],
  hasProcessedInitialPrompt: false,

  /* ------- mutations ------- */
  setStatus: (status) => set({ status }),

  addMessage: (text, isUser) =>
    set((st) => ({
      messages: [
        ...st.messages,
        {
          id: `${Date.now()}-${Math.random()}`,
          text,
          isUser,
          timestamp: new Date(),
        },
      ],
    })),

  setTranscription: (text) => set({ transcription: text }),

  nextQuestion: () => {
    const st = get();

    // After the initial open-ended prompt, always proceed to the next question linearly
    if (!st.hasProcessedInitialPrompt && st.currentQuestionIndex === 0) {
      set({
        hasProcessedInitialPrompt: true,
        currentQuestionIndex: 1,
      });
      get().addMessage(voiceQuestions[1].question, false);
      return;
    }

    // process queued missing fields (keep this logic for later in the flow)
    if (st.missingFields.length) {
      const field = st.missingFields[0];
      const idx = voiceQuestions.findIndex((q) => q.field === field);
      if (idx !== -1) {
        set({
          currentQuestionIndex: idx,
          missingFields: st.missingFields.slice(1),
        });
        get().addMessage(voiceQuestions[idx].question, false);
        return;
      }
    }

    // otherwise move linearly
    if (st.currentQuestionIndex < voiceQuestions.length - 1) {
      set({ currentQuestionIndex: st.currentQuestionIndex + 1 });
      get().addMessage(
        voiceQuestions[st.currentQuestionIndex + 1].question,
        false
      );
    }
  },

  resetVoiceChat: () => {
    set({
      status: VoiceStatus.IDLE,
      messages: [],
      currentQuestionIndex: 0,
      transcription: "",
      isRecording: false,
      missingFields: [],
      hasProcessedInitialPrompt: false,
    });
    if (voiceQuestions.length) {
      get().addMessage(
        `Hi! I'll help you create a shipment. ${voiceQuestions[0].question}`,
        false
      );
    }
  },

  /* ---------- recording ---------- */
  startRecording: () => {
    set({
      isRecording: true,
      status: VoiceStatus.LISTENING,
      transcription: "",
    });
    startListening().catch((e) => {
      console.error(e);
      get().addMessage("Microphone error – please try again.", false);
      set({ status: VoiceStatus.ERROR, isRecording: false });
    });
  },

  stopRecording: async () => {
    set({ isRecording: false, status: VoiceStatus.TRANSCRIBING });
    try {
      const text = await stopListening();
      get().setTranscription(text);
      set({ status: VoiceStatus.CONFIRMING });
      get().addMessage(text, true);

      const q = voiceQuestions[get().currentQuestionIndex];
      if (q) {
        const { isValid } = processTranscription(text, q.field);
        if (!isValid) {
          set({ status: VoiceStatus.ERROR });
          get().addMessage(
            "Hmm, that didn't look right. Let's try again.",
            false
          );
          setTimeout(() => get().setStatus(VoiceStatus.IDLE), 1800);
          return;
        }
      }

      setTimeout(() => {
        if (get().currentQuestionIndex < voiceQuestions.length - 1) {
          get().nextQuestion();
        }
        get().setStatus(VoiceStatus.IDLE);
      }, 600);
    } catch (e) {
      console.error(e);
      set({ status: VoiceStatus.ERROR });
      get().addMessage("Something went wrong while transcribing.", false);
      setTimeout(() => get().setStatus(VoiceStatus.IDLE), 2000);
    }
  },

  /* ---------- helpers ---------- */
  getCurrentQuestion: () =>
    voiceQuestions[get().currentQuestionIndex]?.question ?? "",

  isComplete: () => {
    const st = get();
    return (
      st.hasProcessedInitialPrompt &&
      st.missingFields.length === 0 &&
      st.currentQuestionIndex >= voiceQuestions.length - 1
    );
  },

  setMissingFields: (fields) => set({ missingFields: fields }),
  setHasProcessedInitialPrompt: (b) => set({ hasProcessedInitialPrompt: b }),

  skipToMissingFields: () => {
    // For now, after the initial prompt, always proceed to the next question
    // (parsing not implemented)
    set({ hasProcessedInitialPrompt: true, currentQuestionIndex: 1 });
    get().addMessage(voiceQuestions[1].question, false);
  },

  addValidationError: (msg) => {
    get().addMessage(msg, false);
    get().setStatus(VoiceStatus.IDLE);
  },
}));
