import type { HandlerInput } from "ask-sdk-core"
import launchApl from "@/apls/launch.json"
import talkApl from "@/apls/talk.json"
import * as S3_CONFIG from "@/constants/s3"
import type { TalkContentWithEmotion } from "@/modules/talkClient"
import { renderAplIfSupported } from "@/utils/apl"
import { S3Client } from "@/utils/s3"

const s3Client = new S3Client({
  assetsBucketName: S3_CONFIG.ASSETS_BUCKET_NAME,
  imageAssetFolderName: S3_CONFIG.IMAGE_ASSET_FOLDER_NAME,
  presignedUrlExpireSeconds: S3_CONFIG.SIGNED_URL_EXPIRE_SECONDS,
})

function fileNameValueToUrl(keyFileNameMap: { [key: string]: string }) {
  const result: { [key: string]: string } = {}
  for (const [key, fileName] of Object.entries(keyFileNameMap)) {
    result[key] = s3Client.getSignedImageAssetUrl(fileName)
  }
  return result
}

export const renderLaunchAplIfSupported = (handlerInput: HandlerInput) => {
  renderAplIfSupported(handlerInput, "launch", launchApl, {
    properties: fileNameValueToUrl({ imageUrl: "launch.jpg" }),
  })
}

export const renderTalkAplIfSupported = (
  handlerInput: HandlerInput,
  talkContents: TalkContentWithEmotion[],
) => {
  renderAplIfSupported(handlerInput, "talk", talkApl, {
    properties: {
      talkContents,
      ...fileNameValueToUrl({
        backgroundImageUrl: "background.jpg",
        logoImageUrl: "logo.png",
        faceExcitedHighImageUrl: "face_excited_high.jpg",
        faceExcitedMediumImageUrl: "face_excited_medium.jpg",
        faceExcitedLowImageUrl: "face_excited_low.jpg",
        faceDisappointedHighImageUrl: "face_disappointed_high.jpg",
        faceDisappointedMediumImageUrl: "face_disappointed_medium.jpg",
        faceDisappointedLowImageUrl: "face_disappointed_low.jpg",
      }),
    },
  })
}
