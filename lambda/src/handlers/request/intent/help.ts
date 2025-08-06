import type { HandlerInput } from "ask-sdk-core"
import { HELP_SPEECH } from "@/constants/speeches"
import { isIntentName, isIntentRequestType } from "@/utils/ask"
import { speechWithEmotion } from "@/utils/ssml"

export default {
  canHandle(handlerInput: HandlerInput) {
    return (
      isIntentRequestType(handlerInput) &&
      isIntentName(handlerInput, "AMAZON.HelpIntent")
    )
  },
  handle(handlerInput: HandlerInput) {
    const speakOutput = speechWithEmotion(HELP_SPEECH)
    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt(speakOutput)
      .getResponse()
  },
}
