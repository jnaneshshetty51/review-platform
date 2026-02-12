import * as Minio from 'minio'

export const minioClient = new Minio.Client({
    endPoint: 'localhost',
    port: 9002,
    useSSL: false,
    accessKey: 'minio_user',
    secretKey: 'minio_password',
})

export const BUCKET_NAME = 'review-uploads'
