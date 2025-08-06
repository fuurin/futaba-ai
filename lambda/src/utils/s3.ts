import { S3 } from "aws-sdk"

export class S3Client {
  private s3: S3
  private assetsBucketName: string
  private imageAssetFolderName: string
  private presignedUrlExpireSeconds: number

  constructor({
    assetsBucketName,
    imageAssetFolderName,
    presignedUrlExpireSeconds,
  }: {
    assetsBucketName: string
    imageAssetFolderName: string
    presignedUrlExpireSeconds: number
  }) {
    this.s3 = new S3()
    this.assetsBucketName = assetsBucketName
    this.imageAssetFolderName = imageAssetFolderName
    this.presignedUrlExpireSeconds = presignedUrlExpireSeconds
  }

  getSignedUrl = (objectKey: string) => {
    const s3PreSignedUrl = this.s3.getSignedUrl("getObject", {
      Bucket: this.assetsBucketName,
      Key: objectKey,
      Expires: this.presignedUrlExpireSeconds,
    })

    // console.log(`Util.s3PreSignedUrl: ${objectKey} URL ${s3PreSignedUrl}`)

    return s3PreSignedUrl
  }

  getSignedImageAssetUrl = (fileName: string) => {
    return this.getSignedUrl(`${this.imageAssetFolderName}/${fileName}`)
  }
}
