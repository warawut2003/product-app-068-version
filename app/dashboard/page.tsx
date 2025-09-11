
import { getServerSession } from 'next-auth'
import { authOptions } from '../api/auth/[...nextauth]/route'
import Link from 'next/link'

export default async function DashboardPage() {
    const session = await getServerSession(authOptions)
    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Dashboard</h1>
                <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                    <h2 className="text-xl font-semibold mb-2">ข้อมูลผู้ใช้</h2>
                    <p><span className="font-medium text-gray-600">ยินดีต้อนรับ:</span> {session?.user?.name}</p>
                    <p><span className="font-medium text-gray-600">ชื่อผู้ใช้:</span> {session?.user?.username}</p>
                    <p><span className="font-medium text-gray-600">บทบาท:</span> <span className="capitalize px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">{session?.user?.role}</span></p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4">จัดการบัญชี</h2>
                    {session?.user?.role === 'admin' ? (
                        <Link href="/admin" className="inline-block bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium">ไปที่หน้าจัดการระบบ</Link>
                    ) : (
                        <Link href="/profile" className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">แก้ไขโปรไฟล์และรหัสผ่าน</Link>
                    )}
                </div>
            </div>
        </div>
    )
}