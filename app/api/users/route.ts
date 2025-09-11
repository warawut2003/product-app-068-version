import { prisma } from '@/libs/prisma'
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

// ฟังก์ชันนี้จะทำงานเมื่อมีการส่ง GET request มาที่ /api/users
export async function GET(request: Request) {
    // 1. ตรวจสอบสิทธิ์: เช็คว่าผู้ใช้ที่เรียกเข้ามาเป็น admin หรือไม่
    const session = await getServerSession(authOptions)
    if (session?.user?.role !== 'admin') {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    try {
        // 2. ดึงข้อมูลจาก Database: ใช้ Prisma เพื่อดึงรายชื่อผู้ใช้ทั้งหมด
        const users = await prisma.user.findMany({
            where: {
                // ไม่แสดงข้อมูลของ admin ที่กำลัง login อยู่
                NOT: {
                    u_id: session.user.id,
                },
            },
            select: { // เลือกเฉพาะข้อมูลที่จำเป็นเพื่อความปลอดภัย
                u_id: true,
                username: true,
                name: true,
                role: true,
                createdAt: true,
            },
            orderBy: {
                createdAt: 'desc', // เรียงจากใหม่ไปเก่า
            },
        })

        // 3. ส่งข้อมูลกลับไป: คืนค่าเป็น JSON response
        return NextResponse.json(users)
    } catch (error) {
        console.error('Error fetching users:', error)
        return NextResponse.json(
            { message: 'เกิดข้อผิดพลาดในการดึงข้อมูลผู้ใช้' },
            { status: 500 }
        )
    }
}
