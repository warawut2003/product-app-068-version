'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { signIn } from 'next-auth/react'


export default function LoginPage() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const router = useRouter()

    const onLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        try {
            const res = await signIn('credentials', {
                username,
                password,
                redirect: false,
            })

            if (res?.error) {
                setError('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง')
                return
            }

            // Redirect based on role after successful login
            router.replace('/dashboard') // Default redirect, middleware will handle admin
        } catch (error) {
            setError('เกิดข้อผิดพลาดในการเข้าสู่ระบบ')
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-lg shadow-md">
                <h1 className="text-2xl font-bold text-center text-gray-800">เข้าสู่ระบบ</h1>
                <form onSubmit={onLogin} className="space-y-4">
                    <input className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Username"
                    value={username} onChange={e => setUsername(e.target.value)} required />
                    <input className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Password" type="password"
                    value={password} onChange={e => setPassword(e.target.value)} required />
                    {error && <p className="text-red-600 text-sm text-center">{error}</p>}
                    <div className="flex items-center space-x-4">
                        <button type="submit" className="w-full px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">เข้าสู่ระบบ</button>
                        <Link href="/register" className="w-full px-4 py-2 font-semibold text-center text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2">สมัครสมาชิก</Link>
                    </div>
                </form>
            </div>
        </div>
    )
}