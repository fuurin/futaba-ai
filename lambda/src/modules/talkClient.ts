import { Type } from "@google/genai"
import { AI_NAME } from "@/constants/ai"
import * as GEMINI_CONFIG from "@/constants/gemini"
import * as GROQ_CONFIG from "@/constants/groq"
import type { GeminiTalkContent } from "@/utils/gemini"
import { GeminiClient } from "@/utils/gemini"
import type { GroqTalkContent } from "@/utils/groq"
import { GroqClient } from "@/utils/groq"
import { getSSMParameter } from "@/utils/ssm"
import {
  type Emotion,
  emotions,
  type Intensity,
  intensities,
} from "@/utils/ssml"

type WithEmotion = {
  emotion?: Emotion
  intensity?: Intensity
}
type GeminiTalkContentWithEmotion = GeminiTalkContent & WithEmotion
type GroqTalkContentWithEmotion = GroqTalkContent & WithEmotion

export type TalkContentWithEmotion = typeof AI_NAME extends "Gemini"
  ? GeminiTalkContentWithEmotion
  : GroqTalkContentWithEmotion

export type TalkContentWithEmotionResponse = {
  message: string
  emotion: Emotion
  intensity: Intensity
} | null

const getGeminiClient = async () => {
  const apiKey = await getSSMParameter(GEMINI_CONFIG.API_SSM_PARAMETER_NAME)

  if (!apiKey) {
    throw new Error("Failed to get API key from SSM paremeter store.")
  }

  return new GeminiClient({
    apiKey: apiKey,
    model: GEMINI_CONFIG.MODEL,
    temperature: GEMINI_CONFIG.TEMPERATURE,
    thinkingBudget: GEMINI_CONFIG.THINKING_BUDGET,
    contextPrompt: GEMINI_CONFIG.CONTEXT_PROMPT,
  })
}

const getGroqClient = async () => {
  const apiKey = await getSSMParameter(GROQ_CONFIG.API_SSM_PARAMETER_NAME)

  if (!apiKey) {
    throw new Error("Failed to get API key from SSM paremeter store.")
  }
  return new GroqClient({
    apiKey: apiKey,
    model: GROQ_CONFIG.MODEL,
    temperature: GROQ_CONFIG.TEMPERATURE,
    contextPrompt: GROQ_CONFIG.CONTEXT_PROMPT,
  })
}

const GEMINI_TALK_CONTENT_WITH_EMOTION_RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    message: { type: Type.STRING },
    emotion: { type: Type.STRING, enum: emotions },
    intensity: { type: Type.STRING, enum: intensities },
  },
}

const GROQ_TALK_CONTENT_WITH_EMOTION_RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    message: { type: "string" },
    emotion: { type: "string", enum: emotions },
    intensity: { type: "string", enum: intensities },
  },
}

const talkClientProperties = {
  Gemini: {
    getTalkClient: getGeminiClient,
    responseSchema: GEMINI_TALK_CONTENT_WITH_EMOTION_RESPONSE_SCHEMA,
    userRoleName: "user" as const,
    aiRoleName: "model" as const,
  },
  Groq: {
    getTalkClient: getGroqClient,
    responseSchema: GROQ_TALK_CONTENT_WITH_EMOTION_RESPONSE_SCHEMA,
    userRoleName: "user" as const,
    aiRoleName: "assistant" as const,
  },
}

export const getTalkClient = talkClientProperties[AI_NAME].getTalkClient
export const responseSchema = talkClientProperties[AI_NAME].responseSchema
export const userRoleName = talkClientProperties[AI_NAME].userRoleName
export const aiRoleName = talkClientProperties[AI_NAME].aiRoleName
