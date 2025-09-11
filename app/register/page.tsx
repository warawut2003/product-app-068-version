'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'

export default function RegisterPage(){
    const router = useRouter()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [name, setName] = useState('')
    const [error , setError] = useState('')

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        const res = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, name }),
        })
        if (res.ok) {
            alert('สมัครสมาชิกสำเร็จ! กรุณาเข้าสู่ระบบ')
            router.push('/login')
        } else {
            const data = await res.json()
            setError(data.message || 'เกิดข้อผิดพลาดในการสมัครสมาชิก')
        }
    }

    return(
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-lg shadow-md">
                <h1 className='text-2xl font-bold text-center text-gray-800'>สร้างบัญชีใหม่</h1>
                <form onSubmit={onSubmit} className="space-y-4">
                    <input className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' placeholder="ชื่อ-นามสกุล" value={name} onChange={e =>setName(e.target.value)}  required/>
                    <input className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' placeholder="ชื่อผู้ใช้ (Username)" value={username} onChange={e =>setUsername(e.target.value)}  required/>
                    <input className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="รหัสผ่าน" type='password' value={password} onChange={e => setPassword(e.target.value)} required/>
                    {error && <p className='text-red-600 text-sm text-center'>{error}</p>}
                    <button type="submit" className="w-full px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">สมัครสมาชิก</button>
                </form>
                <div className="text-center text-sm text-gray-600">
                    มีบัญชีอยู่แล้ว?{' '}
                    <Link href="/login" className="font-medium text-blue-600 hover:underline">เข้าสู่ระบบที่นี่</Link>
                </div>
            </div>
        </div>
    )
}