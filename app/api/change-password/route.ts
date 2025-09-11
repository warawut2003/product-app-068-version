import { prisma } from '@/libs/prisma'
import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

export async function POST(request: Request) {
    const session = await getServerSession(authOptions)

    if (!session?.user?.username) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    try {
        const { currentPassword, newPassword } = await request.json()
        const user = await prisma.user.findUnique({
            where: { username: session.user.username },
        })

        if (!user) {
            return NextResponse.json({ message: 'ไม่พบผู้ใช้' }, { status: 404 })
        }

        const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password)

        if (!isCurrentPasswordValid) {
            return NextResponse.json({ message: 'รหัสผ่านปัจจุบันไม่ถูกต้อง' }, { status: 400 })
        }

        const hashedPassword = await bcrypt.hash(newPassword, 12)

        await prisma.user.update({
            where: { u_id: user.u_id },
            data: { password: hashedPassword },
        })

        return NextResponse.json({ message: 'เปลี่ยนรหัสผ่านสำเร็จ' }, { status: 200 })
    } catch (error: any) {
        console.error('เกิดข้อผิดพลาดในการเปลี่ยนรหัสผ่าน:', error)
        return NextResponse.json({ message: 'เกิดข้อผิดพลาดในการเปลี่ยนรหัสผ่าน' }, { status: 500 })
    }
}
