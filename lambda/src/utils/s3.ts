import { S3 } from "aws-sdk"

const EXPIRE_SECONDS = 60 * 1 // seconds
const s3SigV4Client = new S3({ signatureVersion: "v4" })

export const getS3PreSignedUrl = (s3ObjectKey: string) => {
  const bucketName = process.env.S3_PERSISTENCE_BUCKET
  const s3PreSignedUrl = s3SigV4Client.getSignedUrl("getObject", {
    Bucket: bucketName,
    Key: s3ObjectKey,
    Expires: EXPIRE_SECONDS,
  })
  console.log(`Util.s3PreSignedUrl: ${s3ObjectKey} URL ${s3PreSignedUrl}`)
  return s3PreSignedUrl
}
