import type { HandlerInput } from "ask-sdk-core"
import { AI_NAME } from "@/constants/ai"
import { MESSAGE_SLOT_NAME } from "@/constants/ask"
import { TALK_CONTENTS_KEY } from "@/constants/sessionAttributeKeys"
import { REPROMPT_SPEECH } from "@/constants/speeches"
import { renderTalkAplIfSupported } from "@/modules/aplRenderer"
import {
  aiRoleName,
  getTalkClient,
  responseSchema,
  type TalkContentWithEmotion,
  type TalkContentWithEmotionResponse,
  userRoleName,
} from "@/modules/talkClient"
import {
  getSessionAttribute,
  getSlotValue,
  isIntentName,
  isIntentRequestType,
  setSessionAttribute,
} from "@/utils/ask"

import { speechWithEmotion } from "@/utils/ssml"

export default {
  canHandle(handlerInput: HandlerInput) {
    return (
      isIntentRequestType(handlerInput) &&
      isIntentName(handlerInput, "TalkIntent")
    )
  },
  async handle(handlerInput: HandlerInput) {
    // AIクライアントを取得
    const talkClient = await getTalkClient()
    console.log(`Current AI Name: ${AI_NAME}`)

    // intentのmessageスロットから次のメッセージを取得
    const message = getSlotValue(handlerInput, MESSAGE_SLOT_NAME)
    console.log(`message slot: ${message}`)

    // session attibutesから会話履歴を取得
    const talkContents = (getSessionAttribute(
      handlerInput,
      TALK_CONTENTS_KEY,
    ) || []) as TalkContentWithEmotion[]
    // console.log(`session talk contents: ${talkContents}`)

    // 会話履歴にメッセージを追加
    talkContents.push({ role: userRoleName, message })

    // AIにこれまでの会話履歴を渡して次の返答を得る
    const aiResponse = (await talkClient.talk({
      talkContents,
      responseSchema,
    })) as TalkContentWithEmotionResponse
    console.log(`AI response: ${JSON.stringify(aiResponse)}`)

    if (!aiResponse) {
      throw new Error("Failed to get AI response.")
    }

    // 会話履歴にAIの返答を追加してsession attibutesに保存
    talkContents.push({ role: aiRoleName, ...aiResponse })
    setSessionAttribute(handlerInput, TALK_CONTENTS_KEY, talkContents)

    // ディスプレイ表示に対応している場合は、aplに会話履歴を渡してやり取りを表示する
    renderTalkAplIfSupported(handlerInput, talkContents)

    // AIの返答を発話する。次の発話が得られない場合は、repromptで次の発話を促す。
    return handlerInput.responseBuilder
      .speak(
        speechWithEmotion(
          aiResponse.message,
          aiResponse.emotion,
          aiResponse.intensity,
        ),
      )
      .reprompt(speechWithEmotion(REPROMPT_SPEECH, "excited", "low"))
      .withShouldEndSession(false)
      .getResponse()
  },
}
