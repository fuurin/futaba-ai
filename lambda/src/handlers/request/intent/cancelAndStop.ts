import type { HandlerInput } from "ask-sdk-core"
import { BYE_SPEECH } from "@/constants/speeches"
import { isIntentName, isIntentRequestType } from "@/utils/ask"
import { speechWithEmotion } from "@/utils/ssml"

export default {
  canHandle(handlerInput: HandlerInput) {
    return (
      isIntentRequestType(handlerInput) &&
      isIntentName(handlerInput, ["AMAZON.CancelIntent", "AMAZON.StopIntent"])
    )
  },
  handle(handlerInput: HandlerInput) {
    return handlerInput.responseBuilder
      .speak(speechWithEmotion(BYE_SPEECH))
      .getResponse()
  },
}
