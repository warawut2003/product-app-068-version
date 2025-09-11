'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'

export default function Navbar() {
    const { data: session, status } = useSession()

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-8">
                        <Link href="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors">
                            ShoePro
                        </Link>
                        <div className="hidden md:flex items-center space-x-4">
                            <Link href="/products" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                                รองเท้าทั้งหมด
                            </Link>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        {/* สถานะกำลังโหลด */}
                        {status === 'loading' && (
                            <div className="text-gray-500">Loading...</div>
                        )}

                        {/* สถานะ: ยังไม่ได้ล็อกอิน */}
                        {status === 'unauthenticated' && (
                            <>
                                <Link href="/login" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                                    เข้าสู่ระบบ
                                </Link>
                                <Link href="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium transition-colors">
                                    สมัครสมาชิก
                                </Link>
                            </>
                        )}

                        {/* สถานะ: ล็อกอินแล้ว */}
                        {status === 'authenticated' && session?.user && (
                            <>
                                <span className="hidden sm:inline text-gray-700">
                                    สวัสดี, <Link href="/profile" className="font-semibold hover:text-blue-600">{session.user.name}</Link>
                                </span>
                                
                                {session.user.role === 'admin' && (
                                    <>
                                        <Link href="/products/add" className="hidden md:inline-flex items-center text-gray-700 hover:text-blue-600 font-medium">
                                            เพิ่มสินค้า
                                        </Link>
                                        <Link href="/admin" className="text-gray-700 hover:text-blue-600 font-medium">
                                            Admin
                                        </Link>
                                    </>
                                )}

                                <button
                                    onClick={() => signOut({ callbackUrl: '/' })}
                                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 font-medium transition-colors"
                                >
                                    ออกจากระบบ
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}