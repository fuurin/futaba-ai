import type { HandlerInput } from "ask-sdk-core"
import { LAUNCH_SPEECH } from "@/constants/speeches"
import { renderLaunchAplIfSupported } from "@/modules/aplRenderer"
import { isRequestType } from "@/utils/ask"
import { speechWithEmotion } from "@/utils/ssml"

export default {
  canHandle(handlerInput: HandlerInput) {
    return isRequestType(handlerInput, "LaunchRequest")
  },
  handle(handlerInput: HandlerInput) {
    renderLaunchAplIfSupported(handlerInput)

    const speakOutput = speechWithEmotion(LAUNCH_SPEECH)
    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt(speakOutput)
      .getResponse()
  },
}
