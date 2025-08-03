import type { HandlerInput } from "ask-sdk-core"
import speakOutputs from "@/constants/speakOutputs"
import { isRequestType } from "@/utils/ask"
import { messageWithEmotion } from "@/utils/ssml"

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
    return handlerInput.responseBuilder
      .speak(messageWithEmotion(speakOutputs.bye))
      .getResponse()
  },
}
