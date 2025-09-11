import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import Link from "next/link";

export default async function AdminPage() {
    const session = await getServerSession(authOptions)
    return(
        <div className="p-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
                <div className="bg-white p-4 rounded-lg shadow mb-6">
                    <p><span className="font-semibold">ผู้ใช้:</span> {session?.user?.username}</p>
                    <p><span className="font-semibold">บทบาท:</span> {session?.user?.role}</p>
                    <p className="text-sm text-gray-500 mt-2">คุณอยู่ในส่วนของผู้ดูแลระบบ</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link href="/admin/users" className="bg-blue-600 text-white p-4 rounded-lg hover:bg-blue-700 transition-colors text-center font-semibold">Manage Users</Link>
                    {/* สามารถเพิ่มลิงก์สำหรับจัดการส่วนอื่นๆ ได้ที่นี่ เช่น Manage Products */}
                </div>
            </div>
        </div>
    )
}