'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'

export default function ProfilePage() {
    const { data: session } = useSession()
    const [currentPassword, setCurrentPassword] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [confirmNewPassword, setConfirmNewPassword] = useState('')
    const [error, setError] = useState('')
    const [successMessage, setSuccessMessage] = useState('')

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setSuccessMessage('')

        if (newPassword !== confirmNewPassword) {
            setError('รหัสผ่านใหม่และการยืนยันไม่ตรงกัน')
            return
        }

        try {
            const res = await fetch('/api/change-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ currentPassword, newPassword }),
            })

            const data = await res.json()

            if (res.ok) {
                setSuccessMessage(data.message)
            } else {
                setError(data.message)
            }
        } catch (error: any) {
            setError('เกิดข้อผิดพลาดในการเปลี่ยนรหัสผ่าน')
            console.error(error)
        }
    }

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">โปรไฟล์และการตั้งค่า</h1>
                
                {session?.user ? (
                    <div className="space-y-8">
                        {/* User Information Section */}
                        <div className="bg-white p-8 rounded-lg shadow-md">
                            <h2 className="text-2xl font-semibold text-gray-700 mb-4">ข้อมูลส่วนตัว</h2>
                            <div className="space-y-3">
                                <p><span className="font-medium text-gray-600">ชื่อ-นามสกุล:</span> {session.user.name}</p>
                                <p><span className="font-medium text-gray-600">ชื่อผู้ใช้:</span> {session.user.username}</p>
                                <p><span className="font-medium text-gray-600">บทบาท:</span> <span className="capitalize px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">{session.user.role}</span></p>
                            </div>
                        </div>

                        {/* Change Password Section (Only for 'user' role) */}
                        {session.user.role === 'user' && (
                            <div className="bg-white p-8 rounded-lg shadow-md">
                                <h2 className="text-2xl font-semibold text-gray-700 mb-4">เปลี่ยนรหัสผ่าน</h2>
                                <form onSubmit={handleChangePassword} className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">รหัสผ่านปัจจุบัน</label>
                                        <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">รหัสผ่านใหม่</label>
                                        <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">ยืนยันรหัสผ่านใหม่</label>
                                        <input type="password" value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" required />
                                    </div>

                                    {error && <p className="text-red-600 text-sm text-center">{error}</p>}
                                    {successMessage && <p className="text-green-600 text-sm text-center">{successMessage}</p>}

                                    <div>
                                        <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                                            บันทึกการเปลี่ยนแปลง
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="text-center bg-white p-8 rounded-lg shadow-md">
                        <p className="text-gray-600">กรุณาเข้าสู่ระบบเพื่อดูโปรไฟล์ของคุณ</p>
                    </div>
                )}
            </div>
        </div>
    )
}
