import {prisma } from '@/libs/prisma'
import { NextResponse } from 'next/server'

export async function PUT(req: Request, { params} : {params: {p_id : string}}){
    const { p_id } = params;
    const { name, description, price } = await req.json();

    try {
        const product = await prisma.product.update({
            where: {p_id},
            data: {
                name,
                description,
                price,
            }
        })
        return NextResponse.json(product);
    }catch (err) {
        console.error("Error updating product: ", err);
        return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
    }
}

export async function DELETE({params}: {params: {p_id: string}}){
    const { p_id } = params;

    try{
        const deleted = await prisma.product.delete({
        where: {p_id},
    })

    return NextResponse.json(deleted);
    }catch (err) {
        console.error("Error deleting product: ", err);
        return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
    }
    
}