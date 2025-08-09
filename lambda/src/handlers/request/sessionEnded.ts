import type { HandlerInput } from "ask-sdk-core"
import { TALK_CONTENTS_KEY } from "@/constants/sessionAttributeKeys"
import { BYE_SPEECH } from "@/constants/speeches"
import { renderTalkAplIfSupported } from "@/modules/aplRenderer"
import { aiRoleName, type TalkContentWithEmotion } from "@/modules/talkClient"
import { getSessionAttribute, isRequestType } from "@/utils/ask"
import { speechWithEmotion } from "@/utils/ssml"

/* *
 * SessionEndedRequest notifies that a session was ended. This handler will be triggered when a currently open
 * session is closed for one of the following reasons: 1) The user says "exit" or "quit". 2) The user does not
 * respond or says something that does not match an intent defined in your voice model. 3) An error occurs
 * */
export default {
  canHandle(handlerInput: HandlerInput) {
    return isRequestType(handlerInput, "SessionEndedRequest")
  },
  handle(handlerInput: HandlerInput) {
    // 終了時メッセージを会話履歴に追加
    const talkContents = (getSessionAttribute(
      handlerInput,
      TALK_CONTENTS_KEY,
    ) || []) as TalkContentWithEmotion[]
    talkContents.push({
      role: aiRoleName,
      message: BYE_SPEECH,
      emotion: "excited",
      intensity: "medium",
    })

    // ディスプレイ表示に対応している場合は、aplに会話履歴を渡してやり取りを表示する
    renderTalkAplIfSupported(handlerInput, talkContents)

    return handlerInput.responseBuilder
      .speak(speechWithEmotion(BYE_SPEECH, "excited", "medium"))
      .getResponse()
  },
}
