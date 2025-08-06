import type { HandlerInput } from "ask-sdk-core"
import { TALK_CONTENTS_KEY } from "@/constants/sessionAttributeKeys"
import { BYE_SPEECH } from "@/constants/speeches"
import { renderTalkAplIfSupported } from "@/modules/aplRenderer"
import type { TalkContentWithEmotion } from "@/modules/talkContentWithEmotion"
import {
  getSessionAttribute,
  isIntentName,
  isIntentRequestType,
} from "@/utils/ask"
import { speechWithEmotion } from "@/utils/ssml"

export default {
  canHandle(handlerInput: HandlerInput) {
    return (
      isIntentRequestType(handlerInput) &&
      isIntentName(handlerInput, ["AMAZON.CancelIntent", "AMAZON.StopIntent"])
    )
  },
  handle(handlerInput: HandlerInput) {
    // 終了時メッセージを会話履歴に追加
    const talkContents = (getSessionAttribute(
      handlerInput,
      TALK_CONTENTS_KEY,
    ) || []) as TalkContentWithEmotion[]
    talkContents.push({ role: "model", message: BYE_SPEECH })

    // ディスプレイ表示に対応している場合は、aplに会話履歴を渡してやり取りを表示する
    renderTalkAplIfSupported(handlerInput, talkContents)

    return handlerInput.responseBuilder
      .speak(speechWithEmotion(BYE_SPEECH))
      .getResponse()
  },
}
