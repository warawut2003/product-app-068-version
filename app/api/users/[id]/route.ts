import { prisma } from '@/libs/prisma'
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

async function checkAdmin() {
  const session = await getServerSession(authOptions)
  if (session?.user?.role !== 'admin') {
    return { isAdmin: false, session: null }
  }
  return { isAdmin: true, session }
}

export async function PUT(
    request: Request,
    { params }: { params: { id: string } }
) {
    const { isAdmin, session } = await checkAdmin()
    if (!isAdmin) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    try {
        const { id } = params
        if (id === session?.user?.id) {
            return NextResponse.json({ message: 'Cannot change your own role' }, { status: 403 })
        }

        const { role } = await request.json()

        if (!['admin', 'user'].includes(role)) {
            return NextResponse.json({ message: 'Invalid role' }, { status: 400 })
        }

        const updatedUser = await prisma.user.update({
            where: { u_id: id },
            data: { role },
        })

        return NextResponse.json(updatedUser)
    } catch (error) {
        console.error('Error updating user role:', error)
        return NextResponse.json(
            { message: 'เกิดข้อผิดพลาดในการอัปเดต role' },
            { status: 500 }
        )
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    const { isAdmin, session } = await checkAdmin()
    if (!isAdmin) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    try {
        const { id } = params

        if (id === session?.user?.id) {
            return NextResponse.json({ message: 'Cannot delete your own account' }, { status: 403 })
        }

        await prisma.user.delete({
            where: { u_id: id },
        })

        return NextResponse.json({ message: 'ลบผู้ใช้สำเร็จ' }, { status: 200 })
    } catch (error) {
        console.error('Error deleting user:', error)
        return NextResponse.json(
            { message: 'เกิดข้อผิดพลาดในการลบผู้ใช้' },
            { status: 500 }
        )
    }
}
