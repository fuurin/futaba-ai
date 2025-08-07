import { Type } from "@google/genai"
import type { GeminiTalkContent } from "@/utils/gemini"
import {
  type Emotion,
  emotions,
  type Intensity,
  intensities,
} from "@/utils/ssml"

export type TalkContentWithEmotion = GeminiTalkContent & {
  emotion?: Emotion
  intensity?: Intensity
}

export type GeminiTalkContentWithEmotionResponse = {
  message: string
  emotion: Emotion
  intensity: Intensity
}

export const GEMINI_TALK_CONTENT_WITH_EMOTION_RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    message: { type: Type.STRING },
    emotion: { type: Type.STRING, enum: emotions },
    intensity: { type: Type.STRING, enum: intensities },
  },
}
