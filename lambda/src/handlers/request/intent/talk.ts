import type { HandlerInput } from "ask-sdk-core"
import * as GEMINI_CONFIG from "@/constants/gemini"
import { TALK_CONTENTS_KEY } from "@/constants/sessionAttributeKeys"
import { REPROMPT_SPEECH } from "@/constants/speeches"
import { renderTalkAplIfSupported } from "@/modules/aplRenderer"
import {
  GEMINI_TALK_CONTENT_WITH_EMOTION_RESPONSE_SCHEMA,
  type GeminiTalkContentWithEmotionResponse,
  type TalkContentWithEmotion,
} from "@/modules/talkContentWithEmotion"
import {
  getSessionAttribute,
  getSlotValue,
  isIntentName,
  isIntentRequestType,
  setSessionAttribute,
} from "@/utils/ask"
import { GeminiClient } from "@/utils/gemini"
import { getSSMParameter } from "@/utils/ssm"
import { speechWithEmotion } from "@/utils/ssml"

const MESSAGE_INTENT_SLOT_NAME = "message"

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
    const message = getSlotValue(handlerInput, MESSAGE_INTENT_SLOT_NAME)
    console.log(`message slot: ${message}`)

    // session attibutesから会話履歴を取得
    const talkContents = (getSessionAttribute(
      handlerInput,
      TALK_CONTENTS_KEY,
    ) || []) as TalkContentWithEmotion[]
    // console.log(`session talk contents: ${talkContents}`)

    // 会話履歴にメッセージを追加
    talkContents.push({ role: "user", message })

    // geminiにこれまでの会話を渡して次の返答を得る
    const geminiResponseJson = await geminiClient.talkToGemini({
      talkContents,
      responseSchema: GEMINI_TALK_CONTENT_WITH_EMOTION_RESPONSE_SCHEMA,
    })
    console.log(`gemini response: ${geminiResponseJson}`)

    if (!geminiResponseJson) {
      throw new Error("Failed to get gemini response.")
    }

    // 会話履歴にgeminiの返答を追加してsession attibutesに保存
    const geminiResponse = JSON.parse(
      geminiResponseJson,
    ) as GeminiTalkContentWithEmotionResponse
    talkContents.push({ role: "model", ...geminiResponse })
    setSessionAttribute(handlerInput, TALK_CONTENTS_KEY, talkContents)

    // ディスプレイ表示に対応している場合は、aplに会話履歴を渡してやり取りを表示する
    renderTalkAplIfSupported(handlerInput, talkContents)

    // geminiの返答を発話する。次の発話が得られない場合は、repromptで次の発話を促す。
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
