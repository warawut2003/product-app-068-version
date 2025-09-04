import { NextRequest, NextResponse } from "next/server";
import {prisma} from '@/libs/prisma';
import bcrypt from "bcryptjs";

export async function POST(req:Request) {
    try{
        const {username , password, role,name} = await req.json()

        if(!username || !password || !role ||name ){
            return NextResponse.json({error: 'username/password/role/name ห้ามว่าง'}, { status: 400 })
        }

        const exists = await prisma.user.findUnique({ where: { username } })
        if(exists){

        }

        if(exists){
            return NextResponse.json({ error: 'username นี้ถูกใช้แล้ว'}, {status : 409})
        }

        const hashed = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                username,
                password: hashed,
                role: role === 'admin' ? 'admin' : 'user',
                name
            },
            select :{u_id: true, username: true, role: true, createdAt: true}
        })

        return NextResponse.json({ user }, { status: 201 })
    }catch(err){
        console.error(err)
        return NextResponse.json({ error: 'เกิดข้อผิดพลาดของเซิร์ฟเวอร์' }, { status: 500 })
    }
}