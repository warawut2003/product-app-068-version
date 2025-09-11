/* eslint-disable react-hooks/exhaustive-deps */
'use client'

import { useState, useEffect, useCallback } from 'react'

// กำหนด Type สำหรับข้อมูลผู้ใช้ที่จะแสดง
interface User {
    u_id: string
    username: string
    name: string
    role: 'admin' | 'user'
    createdAt: string
}

export default function UserManagementPage() {
    // State สำหรับเก็บรายชื่อผู้ใช้, สถานะการโหลด, และข้อผิดพลาด
    const [users, setUsers] = useState<User[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [actionError, setActionError] = useState('');

    // ฟังก์ชันสำหรับดึงข้อมูลผู้ใช้จาก API
    const fetchUsers = useCallback(async () => {
        setLoading(true)
        setError('')
        try {
            const res = await fetch('/api/users') // เรียก GET /api/users
            if (!res.ok) {
                throw new Error('Failed to fetch users')
            }
            const data = await res.json()
            setUsers(data) // อัปเดต State ด้วยข้อมูลที่ได้มา
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }, [])

    // เรียกใช้ fetchUsers() เมื่อ component ถูก mount ครั้งแรก
    useEffect(() => {
        fetchUsers()
    }, [fetchUsers])

    // ฟังก์ชันสำหรับเปลี่ยน Role ของผู้ใช้
    const handleRoleChange = async (userId: string, newRole: 'admin' | 'user') => {
        setActionError('');
        try {
            // เรียก PUT /api/users/[id] พร้อมส่ง Role ใหม่ไปใน body
            const res = await fetch(`/api/users/${userId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ role: newRole }),
            })
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Failed to update role');
            }
            fetchUsers() // โหลดข้อมูลผู้ใช้ใหม่เพื่ออัปเดตหน้าจอ
        } catch (err: any) {
            setActionError(err.message);
        }
    }

    // ฟังก์ชันสำหรับลบผู้ใช้
    const handleDeleteUser = async (userId: string) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                setActionError('');
                // เรียก DELETE /api/users/[id]
                const res = await fetch(`/api/users/${userId}`, {
                    method: 'DELETE',
                })
                if (!res.ok) {
                    const errorData = await res.json();
                    throw new Error(errorData.message || 'Failed to delete user');
                }
                fetchUsers() // โหลดข้อมูลผู้ใช้ใหม่เพื่ออัปเดตหน้าจอ
            } catch (err: any) {
                setActionError(err.message);
            }
        }
    }

    // แสดงสถานะขณะโหลดข้อมูล
    if (loading) return <div className="p-6">Loading...</div>
    // แสดงข้อผิดพลาดหากการดึงข้อมูลล้มเหลว
    if (error) return <div className="p-6 text-red-500">Error: {error}</div>

    // แสดงตารางข้อมูลผู้ใช้
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">User Management</h1>
            {actionError && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">{actionError}</div>
            )}
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="py-2 px-4 border-b">Name</th>
                            <th className="py-2 px-4 border-b">Username</th>
                            <th className="py-2 px-4 border-b">Role</th>
                            <th className="py-2 px-4 border-b">Joined</th>
                            <th className="py-2 px-4 border-b">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.u_id} className="hover:bg-gray-50">
                                <td className="py-2 px-4 border-b">{user.name}</td>
                                <td className="py-2 px-4 border-b">{user.username}</td>
                                <td className="py-2 px-4 border-b">
                                    <select
                                        value={user.role}
                                        onChange={(e) => handleRoleChange(user.u_id, e.target.value as 'admin' | 'user')}
                                        className="border p-1 rounded"
                                    >
                                        <option value="user">User</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </td>
                                <td className="py-2 px-4 border-b">
                                    {new Date(user.createdAt).toLocaleDateString()}
                                </td>
                                <td className="py-2 px-4 border-b">
                                    <button
                                        onClick={() => handleDeleteUser(user.u_id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
