import type { HandlerInput } from "ask-sdk-core"
import speakOutputs from "@/constants/speakOutputs"
import { isIntentName, isIntentRequestType } from "@/utils/ask"
import { messageWithEmotion } from "@/utils/ssml"

export default {
  canHandle(handlerInput: HandlerInput) {
    return (
      isIntentRequestType(handlerInput) &&
      isIntentName(handlerInput, "AMAZON.HelpIntent")
    )
  },
  handle(handlerInput: HandlerInput) {
    const speakOutput = messageWithEmotion(speakOutputs.help)
    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt(speakOutput)
      .getResponse()
  },
}
