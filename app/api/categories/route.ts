import {prisma} from '@/libs/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
    try{
        const categories = await prisma.category.findMany({
            select: {
                 cgr_id: true,
                cge_name : true,
            }
        })
        return NextResponse.json(categories);
    }catch (err) {
        console.error("Error fetching categories: ", err);
        return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const { cge_name } = await req.json();
        
        if (!cge_name) {
            return NextResponse.json({ error: "Category name is required" }, { status: 400 });
        }

        const newCategory = await prisma.category.create({
            data: {
                cge_name,
            },
        });

        return NextResponse.json(newCategory);
    } catch (err) {
        console.error("Error creating category: ", err);
        return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
    }
}