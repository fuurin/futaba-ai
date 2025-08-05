import type { HandlerInput } from "ask-sdk-core"
import launchApl from "@/apls/launch.json"
import speakOutputs from "@/constants/speakOutputs"
import { isSupportAPL, renderAPL } from "@/utils/apl"
import { isRequestType } from "@/utils/ask"
import { getS3PresignedImageAssetUrl } from "@/utils/s3"
import { messageWithEmotion } from "@/utils/ssml"

export default {
  canHandle(handlerInput: HandlerInput) {
    return isRequestType(handlerInput, "LaunchRequest")
  },
  handle(handlerInput: HandlerInput) {
    if (isSupportAPL(handlerInput)) {
      renderAPL(handlerInput, "launch", launchApl, {
        properties: {
          imageUrl: getS3PresignedImageAssetUrl("launch.jpg"),
        },
      })
    }

    const speakOutput = messageWithEmotion(speakOutputs.launch)
    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt(speakOutput)
      .getResponse()
  },
}
