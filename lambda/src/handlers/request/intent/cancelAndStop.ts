import type { HandlerInput } from "ask-sdk-core"
import speakOutputs from "@/constants/speakOutputs"
import { isIntentName, isIntentRequestType } from "@/utils/ask"
import { messageWithEmotion } from "@/utils/ssml"

export default {
  canHandle(handlerInput: HandlerInput) {
    return (
      isIntentRequestType(handlerInput) &&
      isIntentName(handlerInput, ["AMAZON.CancelIntent", "AMAZON.StopIntent"])
    )
  },
  handle(handlerInput: HandlerInput) {
    return handlerInput.responseBuilder
      .speak(messageWithEmotion(speakOutputs.bye))
      .getResponse()
  },
}
