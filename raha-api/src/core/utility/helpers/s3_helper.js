const {
  S3Client,
  DeleteObjectCommand,
  DeleteObjectsCommand
} = require('@aws-sdk/client-s3')
const { AWS_S3 } = require('../../../config/app_config')
const s3 = new S3Client({
  credentials: {
    accessKeyId: AWS_S3.S3_ACCESS_KEY_ID,
    secretAccessKey: AWS_S3.S3_SECRET_ACCESS_KEY
  },
  region: AWS_S3.S3_BUCKET_REGION,
  endpoint: AWS_S3.S3_ENDPOINT
})

module.exports = {
  s3,
  deleteObjectCommand: async (fileKey) => {
    const command = new DeleteObjectCommand({
        Bucket: AWS_S3.S3_BUCKET_NAME,
        Key: fileKey
    })
    return await s3.send(command)
  },
  deleteObjectsCommand: async (fileKeys = []) => { 
    const command = new DeleteObjectsCommand({
      Bucket: AWS_S3.S3_BUCKET_NAME,
      Delete: {
        Objects: fileKeys.map((eachKey) => ({ Key: eachKey }))
      }
    })
    return await s3.send(command)
  },
  uploadFile: async (fileBuffer, fileName, contentType) => {
    const { PutObjectCommand } = require('@aws-sdk/client-s3')
    const command = new PutObjectCommand({
      Bucket: AWS_S3.S3_BUCKET_NAME,
      Key: fileName,
      Body: fileBuffer,
      ContentType: contentType
    })
    await s3.send(command)
    return `/${fileName}`
  }
}
