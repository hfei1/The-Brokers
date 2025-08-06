import { Audio } from "expo-av";
import { Platform } from "react-native";
import { WaveFile } from "wavefile";

const RECORD_OPTS = Audio.RecordingOptionsPresets.HIGH_QUALITY;

/* ---------- helpers ----------- */
async function blobToWav(blob: Blob): Promise<Blob> {
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)({
    sampleRate: 16000,
  });
  const pcm = await ctx.decodeAudioData(await blob.arrayBuffer());
  const mono = pcm.getChannelData(0);
  const pcm16 = new Int16Array(mono.length);
  for (let i = 0; i < mono.length; i++) pcm16[i] = mono[i] * 0x7fff;

  const wav = new WaveFile();
  wav.fromScratch(1, 16000, "16", pcm16);
  return new Blob([wav.toBuffer()], { type: "audio/wav" });
}

/* ---------- public API -------- */
export async function startRecorder(): Promise<Audio.Recording> {
  const perm = await Audio.requestPermissionsAsync();
  if (perm.status !== "granted") throw new Error("Mic permission denied");
  await Audio.setAudioModeAsync({
    allowsRecordingIOS: true,
    playsInSilentModeIOS: true,
  });

  const rec = new Audio.Recording();
  await rec.prepareToRecordAsync(RECORD_OPTS);
  await rec.startAsync();
  return rec;
}

export async function stopRecorder(
  rec: Audio.Recording,
  backend: string
): Promise<string> {
  await rec.stopAndUnloadAsync();
  const uri = rec.getURI()!;

  /* build FormData */
  const fd = new FormData();
  if (Platform.OS === "web") {
    const webm = await (await fetch(uri)).blob();
    const wav = await blobToWav(webm);
    fd.append("file", new File([wav], "speech.wav", { type: "audio/wav" }));
  } else {
    fd.append("file", {
      uri,
      name: Platform.OS === "ios" ? "speech.wav" : "speech.m4a",
      type: Platform.OS === "ios" ? "audio/wav" : "audio/x-m4a",
    } as any);
  }

  const res = await fetch(`${backend}/transcribe`, {
    method: "POST",
    body: fd,
  });
  const json = await res.json();
  return json.transcript ?? "";
}
