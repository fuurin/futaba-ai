import type { HandlerInput } from "ask-sdk-core"
import speakOutputs from "@/constants/speakOutputs"
import { getSlotValue, isIntentName, isIntentRequestType } from "@/utils/ask"
// import { messageWithEmotion } from "@/utils/ssml"

export default {
  canHandle(handlerInput: HandlerInput) {
    return (
      isIntentRequestType(handlerInput) &&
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
        .reprompt(speakOutputs.reprompt)
        // .withShouldEndSession(false)
        .getResponse()
    )
  },
}
