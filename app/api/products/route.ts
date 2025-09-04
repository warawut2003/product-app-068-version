import {prisma} from '@/libs/prisma'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
    try {
        // ดึง query parameters จาก URL
        const { searchParams } = new URL(request.url);
        const categoryName = searchParams.get('category');
        
        let products;
        
        // ถ้ามี categoryName ให้ใช้ where เพื่อกรองข้อมูล
        if (categoryName) {
            products = await prisma.product.findMany({
                where: {
                    category: {
                        cge_name: categoryName, // กรองด้วยชื่อหมวดหมู่
                    },
                },
                select: {
                    p_id: true,
                    name: true,
                    description: true,
                    price: true,
                    imageUrl: true,
                    category: {
                        select: {
                            cge_name: true,
                        },
                    },
                }
            });
        } else {
            // ถ้าไม่มี categoryName ให้ดึงข้อมูลทั้งหมด
            products = await prisma.product.findMany({
                select: {
                    p_id: true,
                    name: true,
                    description: true,
                    price: true,
                    imageUrl: true,
                    category: {
                        select: {
                            cge_name: true,
                        },
                    },
                }
            });
        }

        console.log("Fetched products: ", products);
        return NextResponse.json(products);

    } catch (err) {
        console.error("Error fetching product: ", err);
        return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
    }
}
export async function POST(req: Request) {
    try {
        const { name, description, price,catagoryId,imageUrl } = await req.json();
        const product = await prisma.product.create({
            data: {
                name,
                description,
                catagoryId,
                price,
                imageUrl,
            },
        });
        return NextResponse.json(product);
    } catch (err) {
        console.error("Error creating product: ", err);
        return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
    }
}


