import type { HandlerInput } from "ask-sdk-core"
import launchApl from "@/apls/launch.json"
import talkApl from "@/apls/talk.json"
import * as S3_CONFIG from "@/constants/s3"
import type { TalkContentWithEmotion } from "@/modules/talkContentWithEmotion"
import { renderAplIfSupported } from "@/utils/apl"
import { S3Client } from "@/utils/s3"

const s3Client = new S3Client({
  assetsBucketName: S3_CONFIG.ASSETS_BUCKET_NAME,
  imageAssetFolderName: S3_CONFIG.IMAGE_ASSET_FOLDER_NAME,
  presignedUrlExpireSeconds: S3_CONFIG.SIGNED_URL_EXPIRE_SECONDS,
})

export const renderLaunchAplIfSupported = (handlerInput: HandlerInput) => {
  renderAplIfSupported(handlerInput, "launch", launchApl, {
    properties: {
      imageUrl: s3Client.getSignedImageAssetUrl("launch.jpg"),
    },
  })
}

export const renderTalkAplIfSupported = (
  handlerInput: HandlerInput,
  talkContents: TalkContentWithEmotion[],
) => {
  renderAplIfSupported(handlerInput, "talk", talkApl, {
    properties: {
      talkContents: talkContents,
      backgroundImageUrl: s3Client.getSignedImageAssetUrl("background.jpg"),
      logoImageUrl: s3Client.getSignedImageAssetUrl("logo.png"),
      faceImageUrl: s3Client.getSignedImageAssetUrl("face.jpg"),
    },
  })
}
