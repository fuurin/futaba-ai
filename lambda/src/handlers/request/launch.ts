import type { HandlerInput } from "ask-sdk-core"
import speakOutputs from "@/constants/speakOutputs"
import { isRequestType } from "@/utils/ask"
import { messageWithEmotion } from "@/utils/ssml"

export default {
  canHandle(handlerInput: HandlerInput) {
    return isRequestType(handlerInput, "LaunchRequest")
  },
  handle(handlerInput: HandlerInput) {
    const speakOutput = messageWithEmotion(speakOutputs.launch)
    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt(speakOutput)
      .getResponse()
  },
}
