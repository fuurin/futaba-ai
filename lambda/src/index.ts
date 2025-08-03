import { type HandlerInput, SkillBuilders } from "ask-sdk-core"
import type { Handler } from "aws-lambda"
import { getSlotValue, isIntentName, isRequestType } from "@/ask_utils"
import SPEAK_OUTPUTS from "@/constants/speak_outputs.json"
import { messageWithEmotion } from "@/ssml_utils"

const LaunchRequestHandler = {
  canHandle(handlerInput: HandlerInput) {
    return isRequestType(handlerInput, "LaunchRequest")
  },
  handle(handlerInput: HandlerInput) {
    const speakOutput = messageWithEmotion(SPEAK_OUTPUTS.launch)
    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt(speakOutput)
      .getResponse()
  },
}

const TalkIntentHandler = {
  canHandle(handlerInput: HandlerInput) {
    return (
      isRequestType(handlerInput, "IntentRequest") &&
      isIntentName(handlerInput, "TalkIntent")
    )
  },
  async handle(handlerInput: HandlerInput) {
    // session attibutesから会話履歴を取得
    // const sessionAttributes = handlerInput.attributesManager.getSessionAttributes()
    // const messages = sessionAttributes.messages || []
    // console.log(`session messages: ${messages}`)

    // intentのmessageスロットから次のメッセージを取得
    const message = getSlotValue(handlerInput, "message")
    console.log(`message slot: ${message}`)

    // 会話履歴にメッセージを追加
    // messages.push(message)

    // geminiにこれまでの会話を渡して次の返答を得る
    // let geminiResponse = await talkToGemini({ messages })
    // console.log(`gemini response: ${geminiResponse}`)

    // 会話履歴にgeminiの返答を追加してsession attibutesに保存
    // if(geminiResponse) {
    //   messages.push(geminiResponse)
    //   sessionAttributes.messages = messages
    //   handlerInput.attributesManager.setSessionAttributes(sessionAttributes)
    // }

    // ディスプレイ表示に対応している場合は、aplにメッセージを渡してやり取りを表示する
    // showTalkApl({
    //   handlerInput,
    //   messages: messages.map((message, index) => ({
    //     message: message,
    //     fromUser: index % 2 === 0
    //   }))
    // })

    // geminiの返答を発話する。repromptで、次の入力がないとき、次の発話を促す。
    return (
      handlerInput.responseBuilder
        .speak(message)
        .reprompt(SPEAK_OUTPUTS.reprompt)
        // .withShouldEndSession(false)
        .getResponse()
    )
  },
}

const HelpIntentHandler = {
  canHandle(handlerInput: HandlerInput) {
    return (
      isRequestType(handlerInput, "IntentRequest") &&
      isIntentName(handlerInput, "AMAZON.HelpIntent")
    )
  },
  handle(handlerInput: HandlerInput) {
    const speakOutput = messageWithEmotion(SPEAK_OUTPUTS.help)

    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt(speakOutput)
      .getResponse()
  },
}

const CancelAndStopIntentHandler = {
  canHandle(handlerInput: HandlerInput) {
    return (
      isRequestType(handlerInput, "IntentRequest") &&
      isIntentName(handlerInput, ["AMAZON.CancelIntent", "AMAZON.StopIntent"])
    )
  },
  handle(handlerInput: HandlerInput) {
    return handlerInput.responseBuilder
      .speak(messageWithEmotion(SPEAK_OUTPUTS.bye))
      .getResponse()
  },
}

/* *
 * FallbackIntent triggers when a customer says something that doesn’t map to any intents in your skill
 * It must also be defined in the language model (if the locale supports it)
 * This handler can be safely added but will be ignored in locales that do not support it yet
 * */
const FallbackIntentHandler = {
  canHandle(handlerInput: HandlerInput) {
    return (
      isRequestType(handlerInput, "IntentRequest") &&
      isIntentName(handlerInput, "AMAZON.FallbackIntent")
    )
  },
  handle(handlerInput: HandlerInput) {
    const speakOutput = SPEAK_OUTPUTS.fallback
    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt(speakOutput)
      .getResponse()
  },
}

/* *
 * SessionEndedRequest notifies that a session was ended. This handler will be triggered when a currently open
 * session is closed for one of the following reasons: 1) The user says "exit" or "quit". 2) The user does not
 * respond or says something that does not match an intent defined in your voice model. 3) An error occurs
 * */
const SessionEndedRequestHandler = {
  canHandle(handlerInput: HandlerInput) {
    return isRequestType(handlerInput, "SessionEndedRequest")
  },
  handle(handlerInput: HandlerInput) {
    return handlerInput.responseBuilder
      .speak(messageWithEmotion(SPEAK_OUTPUTS.bye))
      .getResponse()
  },
}

// Generic error handling to capture any syntax or routing errors. If you receive an error
// stating the request handler chain is not found, you have not implemented a handler for
// the intent being invoked or included it in the skill builder below.
const ErrorHandler = {
  canHandle() {
    return true
  },
  handle(handlerInput: HandlerInput, error: Error) {
    console.error(`~~~~ Error handled: ${error}`)
    const speakOutput = SPEAK_OUTPUTS.error

    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt(speakOutput)
      .getResponse()
  },
}

// The SkillBuilder acts as the entry point for your skill, routing all request and response
// payloads to the handlers above. Make sure any new handlers or interceptors you've
// defined are included below. The order matters - they're processed top to bottom.
export const handler: Handler = async (event, context) => {
  const skill = SkillBuilders.custom()
    .addRequestHandlers(
      LaunchRequestHandler,
      HelpIntentHandler,
      CancelAndStopIntentHandler,
      TalkIntentHandler,
      FallbackIntentHandler,
      SessionEndedRequestHandler,
    )
    .addErrorHandlers(ErrorHandler)
    .create()

  return skill.invoke(event, context)
}
