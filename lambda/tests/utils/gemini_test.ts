// lambdaディレクトリ直下において、以下のコマンドで実行
// npx ts-node -r tsconfig-paths/register tests/utils/gemini_test.ts

import path from "node:path"
import { Type } from "@google/genai"
import dotenv from "dotenv"
import * as GEMINI_CONFIG from "@/constants/gemini"
import type { TalkContentWithEmotionResponse } from "@/modules/talkClient"
import { GeminiClient } from "@/utils/gemini"
import { emotions, intensities } from "@/utils/ssml"

dotenv.config({ path: path.resolve(__dirname, "../test.env"), quiet: true })

const geminiClient = new GeminiClient({
  apiKey: process.env.GEMINI_API_KEY as string,
  model: GEMINI_CONFIG.MODEL,
  temperature: GEMINI_CONFIG.TEMPERATURE,
  thinkingBudget: GEMINI_CONFIG.THINKING_BUDGET,
  contextPrompt: GEMINI_CONFIG.CONTEXT_PROMPT,
})

async function main() {
  const response = (await geminiClient.talk({
    talkContents: [
      // やっぱりGroqの各モデルより安定感がある。JSON生成も失敗しない。
      { role: "user", message: "こんにちは！" },
      {
        role: "model",
        message: "こんにちは！あなたに会えて嬉しいな。何か面白いことあった？",
      },
      { role: "user", message: "今日散歩していたら猫を見つけたよ！" },
      {
        role: "model",
        message:
          "え、猫ちゃん！どこで？どんな猫だった？私も猫と遊ぶの大好きなんだ！",
      },
      {
        role: "user",
        message:
          "近くのお弁当屋さんの脇で見つけたよ！茶色くて小さい子猫だったよ！",
      },
      {
        role: "model",
        message:
          "子猫ちゃん！それは可愛いね！触れたりした？私、猫見るとついつい話しかけちゃうんだ！",
      },
      { role: "user", message: "かわいいよね、どんなことを話しかけるの？" },
    ],
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        message: { type: Type.STRING },
        emotion: { type: Type.STRING, enum: emotions },
        intensity: { type: Type.STRING, enum: intensities },
      },
    },
  })) as TalkContentWithEmotionResponse

  console.log(response)

  if (response) {
    console.log({
      emotion: response.emotion,
      intensity: response.intensity,
    })
    console.log(
      `${JSON.stringify({ role: "model", message: response.message })},`,
    )
  }
}

main()
