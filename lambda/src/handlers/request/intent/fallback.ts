import type { HandlerInput } from "ask-sdk-core"
import { FALLBACK_SPEECH } from "@/constants/speeches"
import { isIntentName, isIntentRequestType } from "@/utils/ask"

/* *
 * FallbackIntent triggers when a customer says something that doesn’t map to any intents in your skill
 * It must also be defined in the language model (if the locale supports it)
 * This handler can be safely added but will be ignored in locales that do not support it yet
 * */
export default {
  canHandle(handlerInput: HandlerInput) {
    return (
      isIntentRequestType(handlerInput) &&
      isIntentName(handlerInput, "AMAZON.FallbackIntent")
    )
  },
  handle(handlerInput: HandlerInput) {
    return handlerInput.responseBuilder
      .speak(FALLBACK_SPEECH)
      .reprompt(FALLBACK_SPEECH)
      .getResponse()
  },
}
