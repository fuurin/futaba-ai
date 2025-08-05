import { S3 } from "aws-sdk"
import {
  ASSETS_BUCKET_NAME,
  IMAGE_ASSET_FOLDER_NAME,
  PRESIGNED_URL_EXPIRE_SECONDS,
} from "@/constants/s3"

export const getS3PreSignedUrl = (bucketName: string, objectKey: string) => {
  const s3 = new S3({ signatureVersion: "v4" })
  const s3PreSignedUrl = s3.getSignedUrl("getObject", {
    Bucket: bucketName,
    Key: objectKey,
    Expires: PRESIGNED_URL_EXPIRE_SECONDS,
  })
  console.log(`Util.s3PreSignedUrl: ${objectKey} URL ${s3PreSignedUrl}`)

  return s3PreSignedUrl
}

export const getS3PresignedImageAssetUrl = (fileName: string) => {
  return getS3PreSignedUrl(
    ASSETS_BUCKET_NAME,
    `${IMAGE_ASSET_FOLDER_NAME}/${fileName}`,
  )
}
