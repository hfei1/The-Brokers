import { Audio } from "expo-av";
import { BACKEND } from "../constants/config";
import { startRecorder, stopRecorder } from "./audioUtils";
import { useShipmentStore } from "../store/shipmentStore";

let recorder: Audio.Recording | null = null;

/* ---------- record helpers ---------- */
export async function startListening() {
  recorder = await startRecorder();
}

export async function stopListening(): Promise<string> {
  if (!recorder) throw new Error("No active recording");
  const text = await stopRecorder(recorder, BACKEND);
  recorder = null;
  return text;
}

/* ---------- validation + persistence ---------- */
export function processTranscription(text: string, field: string) {
  const cleaned = text.trim();
  const isValid = cleaned.length > 0; // extend with your own rules
  if (isValid) {
    const update = useShipmentStore.getState().updateCurrentShipment;
    update(field as any, cleaned);
  }
  return { isValid, cleaned };
}
