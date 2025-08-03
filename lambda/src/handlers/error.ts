import type { HandlerInput } from "ask-sdk-core"
import speakOutputs from "@/constants/speakOutputs"

// Generic error handling to capture any syntax or routing errors. If you receive an error
// stating the request handler chain is not found, you have not implemented a handler for
// the intent being invoked or included it in the skill builder below.
export default {
  canHandle() {
    return true
  },
  handle(handlerInput: HandlerInput, error: Error) {
    console.error(`~~~~ Error handled: ${error}`)
    const speakOutput = speakOutputs.error

    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt(speakOutput)
      .getResponse()
  },
}
