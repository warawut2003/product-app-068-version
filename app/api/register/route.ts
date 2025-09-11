import { prisma } from '@/libs/prisma'
import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    try {
        const { username, password, name } = await request.json()

        // ตรวจสอบว่า username ถูกใช้ไปหรือยัง
        const existingUser = await prisma.user.findUnique({
            where: { username: username }
        })

        if (existingUser) {
            return NextResponse.json({ message: 'Username นี้ถูกใช้ไปแล้ว' }, { status: 400 })
        }

        // เข้ารหัสรหัสผ่าน
        const hashedPassword = await bcrypt.hash(password, 12)

        // สร้างผู้ใช้ใหม่
        const newUser = await prisma.user.create({
            data: {
                username,
                password: hashedPassword,
                name: name,
            },
        })

        return NextResponse.json({ message: 'สร้างบัญชีสำเร็จ' }, { status: 201 })
    } catch (error: any) {
        console.error('เกิดข้อผิดพลาดในการสร้างบัญชี:', error)
        return NextResponse.json({ message: 'เกิดข้อผิดพลาดในการสร้างบัญชี' }, { status: 500 })
    }
}
