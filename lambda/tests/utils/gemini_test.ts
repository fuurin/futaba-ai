// lambdaディレクトリ直下において、以下のコマンドで実行
// npx ts-node -r tsconfig-paths/register tests/utils/gemini_test.ts

import path from "node:path"
import { Type } from "@google/genai"
import dotenv from "dotenv"
import * as GEMINI_CONFIG from "@/constants/gemini"
import { GeminiClient } from "@/utils/gemini"
import {
  type Emotion,
  emotions,
  type Intensity,
  intensities,
} from "@/utils/ssml"

dotenv.config({ path: path.resolve(__dirname, "../test.env"), quiet: true })

const geminiClient = new GeminiClient({
  apiKey: process.env.GEMINI_API_KEY as string,
  model: GEMINI_CONFIG.MODEL,
  temperature: GEMINI_CONFIG.TEMPERATURE,
  thinkingBudget: GEMINI_CONFIG.THINKING_BUDGET,
  contextPrompt: GEMINI_CONFIG.CONTEXT_PROMPT,
})

async function main() {
  const response = await geminiClient.talkToGemini({
    talkContents: [{ role: "user", message: "こんにちは！" }],
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        message: { type: Type.STRING },
        emotion: { type: Type.STRING, enum: emotions },
        intensity: { type: Type.STRING, enum: intensities },
      },
    },
  })

  console.log(response)

  if (response) {
    const responseJson = JSON.parse(response) as {
      message: string
      emotion: Emotion
      intensity: Intensity
    }
    console.log({
      emotion: responseJson.emotion,
      intensity: responseJson.intensity,
    })
    console.log(
      `${JSON.stringify({ role: "model", message: responseJson.message })},`,
    )
  }
}

main()
