import type { HandlerInput } from "ask-sdk-core"
import launchApl from "@/apls/launch.json"
import * as S3_CONFIG from "@/constants/s3"
import { LAUNCH_SPEECH } from "@/constants/speeches"
import { isSupportAPL, renderAPL } from "@/utils/apl"
import { isRequestType } from "@/utils/ask"
import { S3Client } from "@/utils/s3"
import { speechWithEmotion } from "@/utils/ssml"

const s3Client = new S3Client({
  assetsBucketName: S3_CONFIG.ASSETS_BUCKET_NAME,
  imageAssetFolderName: S3_CONFIG.IMAGE_ASSET_FOLDER_NAME,
  presignedUrlExpireSeconds: S3_CONFIG.SIGNED_URL_EXPIRE_SECONDS,
})

export default {
  canHandle(handlerInput: HandlerInput) {
    return isRequestType(handlerInput, "LaunchRequest")
  },
  handle(handlerInput: HandlerInput) {
    if (isSupportAPL(handlerInput)) {
      renderAPL(handlerInput, "launch", launchApl, {
        properties: {
          imageUrl: s3Client.getSignedImageAssetUrl("launch.jpg"),
        },
      })
    }

    const speakOutput = speechWithEmotion(LAUNCH_SPEECH)
    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt(speakOutput)
      .getResponse()
  },
}
