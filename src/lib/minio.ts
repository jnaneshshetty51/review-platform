import * as Minio from 'minio'

export const minioClient = new Minio.Client({
    endPoint: 'localhost',
    port: 9002,
    useSSL: false,
    accessKey: 'minio_user',
    secretKey: 'minio_password',
})

export const BUCKET_NAME = 'review-uploads'

// Initialize bucket with public read policy
export async function ensureBucketExists() {
    try {
        const exists = await minioClient.bucketExists(BUCKET_NAME)

        if (!exists) {
            await minioClient.makeBucket(BUCKET_NAME, 'us-east-1')

            // Set public read policy
            const policy = {
                Version: '2012-10-17',
                Statement: [
                    {
                        Effect: 'Allow',
                        Principal: { AWS: ['*'] },
                        Action: ['s3:GetObject'],
                        Resource: [`arn:aws:s3:::${BUCKET_NAME}/*`],
                    },
                ],
            }

            await minioClient.setBucketPolicy(BUCKET_NAME, JSON.stringify(policy))
            console.log(`Bucket ${BUCKET_NAME} created with public read policy`)
        }

        return true
    } catch (error) {
        console.error('Error ensuring bucket exists:', error)
        return false
    }
}

// Generate public URL for an object
export function getPublicUrl(objectName: string): string {
    return `http://localhost:9002/${BUCKET_NAME}/${objectName}`
}
