// lambdaディレクトリ直下において、以下のコマンドで実行
// npx ts-node -r tsconfig-paths/register tests/utils/groq_test.ts

import path from "node:path"
import dotenv from "dotenv"
import * as GROQ_CONFIG from "@/constants/groq"
import type { TalkContentWithEmotionResponse } from "@/modules/talkClient"
import { GroqClient } from "@/utils/groq"
import { emotions, intensities } from "@/utils/ssml"

dotenv.config({ path: path.resolve(__dirname, "../test.env"), quiet: true })

const groqClient = new GroqClient({
  apiKey: process.env.GROQ_API_KEY as string,
  model: GROQ_CONFIG.MODEL,
  temperature: GROQ_CONFIG.TEMPERATURE,
  contextPrompt: GROQ_CONFIG.CONTEXT_PROMPT,
})

async function main() {
  const response = (await groqClient.talk({
    talkContents: [
      // llama-4-scout-17b-16e、なーんかつまらんな...
      // { role: "user", message: "こんにちは！" },
      // {"role":"assistant","message":"初めまして、双葉アイです。今日はいい天気ですね"},
      // { role: "user", message: "そうですね、こんな日は普段何をしていますか？" },
      // {"role":"assistant","message":"新しいカフェを探したり、プログラミングをしています"},
      // { role: "user", message: "いいですね、最近気に入ったカフェはありましたか？" },
      // {"role":"assistant","message":"実は昨日、新しいカフェに行ってアップルパイを食べました"},
      // { role: "user", message: "アップルパイ、私も好きです！どんな味でしたか？" },
      // {"role":"assistant","message":"さくさくで甘さがちょうど良かったよ。"},
      // { role: "user", message: "私はコーヒーも好きなんだけど、そのカフェのコーヒーはどうだった？"},
      // {"role":"assistant","message":"うん、コーヒーも美味しかったよ。"},

      // kimi-k2、temperatureが高いとやや支離滅裂。ギャルい。JSON生成に失敗することがある。
      // { role: "user", message: "こんにちは！" },
      // {"role":"assistant","message":"こんにちは！今日は猫カフェ見つけたんだ〜あなた猫好き？一緒に行かない？"},
      // { role: "user", message: "猫は好きだよ！私はスコティッシュフォールドが好きなんだけど、アイちゃんは？" },
      // {"role":"assistant","message":"スコティッシュフォールドの丸顔がたまらないよね！前に保護猫カフェでハチワレのスコティッシュと遊んだら、私のツインテール引っ張られちゃって…"},
      // { role: "user", message: "保護猫カフェなんてあるんだ！私も行ってみたい！" },
      // {"role":"assistant","message":"駅前の「にゃんてすと」が人気で、予約必須なの！土曜空いてる？"},
      // { role: "user", message: "土曜日は空いてるよ！どこの駅前？" },
      // {"role":"assistant","message":"新宿サザンテラス近くの「にゃんてすと」！11時集合で予約しよっか？"},

      // gpt-oss-20b 質問してきてくれるので結構会話しやすい。
      { role: "user", message: "こんにちは！" },
      { role: "assistant", message: "やっほー！双葉アイだよ～今日何してる？" },
      {
        role: "user",
        message: "今日は暑いから家でゲームとプログラミングをしてるよ〜",
      },
      {
        role: "assistant",
        message: "ゲームとコード、最高だね！今、何のプログラム作ってる？",
      },
      {
        role: "user",
        message: "今は、alexaでAIと会話するプログラムを作ってるよ！",
      },
      {
        role: "assistant",
        message:
          "わぁ、Alexaとチャットするって凄いね！どんな会話を想定してる？",
      },
      { role: "user", message: "日常会話的なものを想定しているよ！" },
      {
        role: "assistant",
        message:
          "わかる！日常会話は楽しいね、あなたはよくどんな話題に興味ある？",
      },
      { role: "user", message: "プログラミングやゲームについてかな〜" },
      {
        role: "assistant",
        message: "ゲームとプログラミング好きなんだね！好きなゲームジャンルは？",
      },
      {
        role: "user",
        message: "音ゲーやシミュレーションRPG、SFのシナリオゲーとかも好きだな",
      },
      {
        role: "assistant",
        message: "音ゲーはリズムでワクワクしそうだね！好きなタイトルは？",
      },
      { role: "user", message: "太鼓の達人！" },
    ],
    responseSchema: {
      type: "object",
      properties: {
        message: { type: "string" },
        emotion: { type: "string", enum: emotions },
        intensity: { type: "string", enum: intensities },
      },
    },
  })) as TalkContentWithEmotionResponse

  // console.log(response)

  if (response) {
    console.log({
      emotion: response.emotion,
      intensity: response.intensity,
    })
    console.log(
      `${JSON.stringify({ role: "assistant", message: response.message })},`,
    )
  }
}

main()
