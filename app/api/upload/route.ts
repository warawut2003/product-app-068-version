// app/api/upload/route.ts
import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

// ตั้งค่า Cloudinary จาก Environment Variables
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request: Request) {
    try {
        
        const formData = await request.formData();
        const file = formData.get('file');

        if (!file || typeof file === 'string' || !(file instanceof File)) {
            return NextResponse.json({ error: 'No file uploaded or invalid file type' }, { status: 400 });
        }

        
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        type CloudinaryResult = {
            secure_url: string;

        };

        
        const result = await new Promise<CloudinaryResult>((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { folder: 'my-store-shoes' },
                (error, result) => {
                    if (error) {
                        reject(error);
                    } else {
                        
                        resolve(result as CloudinaryResult);
                    }
                }
            ).end(buffer);
        });

        return NextResponse.json({ imageUrl: result.secure_url });
    } catch (err) {
        console.error('Error uploading file to Cloudinary:', err);
        return NextResponse.json({ error: 'Failed to upload image' }, { status: 500 });
    }
}