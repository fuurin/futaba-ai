import { Type } from "@google/genai"
import type { HandlerInput } from "ask-sdk-core"
import * as GEMINI_CONFIG from "@/constants/gemini"
// import * as S3_CONFIG from "@/constants/s3"
import { REPROMPT_SPEECH } from "@/constants/speeches"
// import { isSupportAPL, renderAPL } from "@/utils/apl"
import {
  getSessionAttribute,
  getSlotValue,
  isIntentName,
  isIntentRequestType,
  setSessionAttribute,
} from "@/utils/ask"
import { GeminiClient, type TalkContent } from "@/utils/gemini"
// import { S3Client } from "@/utils/s3"
import { getSSMParameter } from "@/utils/ssm"
import {
  type Emotion,
  emotions,
  type Intensity,
  intensities,
  speechWithEmotion,
} from "@/utils/ssml"

type TalkContentWithEmotion = TalkContent & {
  emotion?: Emotion
  intensity?: Intensity
}

type GeminiTalkResponse = {
  message: string
  emotion: Emotion
  intensity: Intensity
}

const geminiTalkResponseSchema = {
  type: "object",
  properties: {
    message: { type: Type.STRING },
    emotion: { type: Type.STRING, enum: emotions },
    intensity: { type: Type.STRING, enum: intensities },
  },
}
const geminitTalkContentsKey = "talkContents"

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

// const showTalkApl = (
//   handlerInput: HandlerInput,
//   talkContents: TalkContentWithEmotion[],
// ) => {
//   const s3Client = new S3Client({
//     assetsBucketName: S3_CONFIG.ASSETS_BUCKET_NAME,
//     imageAssetFolderName: S3_CONFIG.IMAGE_ASSET_FOLDER_NAME,
//     presignedUrlExpireSeconds: S3_CONFIG.SIGNED_URL_EXPIRE_SECONDS,
//   })
//   renderAPL(handlerInput, "talk", talkApl, {
//     properties: {
//       talkContents: talkContents,
//       backgroundImageUrl: s3Client.getSignedImageAssetUrl("background.jpg"),
//       faceImageUrl: s3Client.getSignedImageAssetUrl("face.png")
//     },
//   })
// }

export default {
  canHandle(handlerInput: HandlerInput) {
    return (
      isIntentRequestType(handlerInput) &&
      isIntentName(handlerInput, "TalkIntent")
    )
  },
  async handle(handlerInput: HandlerInput) {
    // geminiクライアントを取得
    const geminiClient = await getGeminiClient()

    // intentのmessageスロットから次のメッセージを取得
    const message = getSlotValue(handlerInput, "message")
    console.log(`message slot: ${message}`)

    // session attibutesから会話履歴を取得
    const talkContents = (getSessionAttribute(
      handlerInput,
      geminitTalkContentsKey,
    ) || []) as TalkContentWithEmotion[]
    console.log(`session talk contents: ${talkContents}`)

    // 会話履歴にメッセージを追加
    talkContents.push({ role: "user", message })

    // geminiにこれまでの会話を渡して次の返答を得る
    const geminiResponseJson = await geminiClient.talkToGemini({
      talkContents,
      responseSchema: geminiTalkResponseSchema,
    })
    console.log(`gemini response: ${geminiResponseJson}`)

    if (!geminiResponseJson) {
      throw new Error("Failed to get gemini response.")
    }

    // 会話履歴にgeminiの返答を追加してsession attibutesに保存
    const geminiResponse = JSON.parse(geminiResponseJson) as GeminiTalkResponse
    talkContents.push({ role: "model", ...geminiResponse })
    setSessionAttribute(handlerInput, geminitTalkContentsKey, talkContents)

    // ディスプレイ表示に対応している場合は、aplに会話履歴を渡してやり取りを表示する
    // if (isSupportAPL(handlerInput)) {
    //   showTalkApl(handlerInput, talkContents)
    // }

    // geminiの返答を発話する。repromptで次の発話が得られない場合は、次の発話を促す。
    return handlerInput.responseBuilder
      .speak(
        speechWithEmotion(
          geminiResponse.message,
          geminiResponse.emotion,
          geminiResponse.intensity,
        ),
      )
      .reprompt(speechWithEmotion(REPROMPT_SPEECH, "excited", "low"))
      .withShouldEndSession(false)
      .getResponse()
  },
}
