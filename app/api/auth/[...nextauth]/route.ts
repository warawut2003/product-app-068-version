import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { prisma } from '@/libs/prisma'
import bcrypt from 'bcryptjs'
import { PrismaAdapter } from '@next-auth/prisma-adapter'
import type { NextAuthOptions } from "next-auth"

export const authOptions: NextAuthOptions = {
    adapter: PrismaAdapter(prisma),
    session: { strategy: 'jwt' as const },
    providers: [
        Credentials({
            name: 'credentials',
            credentials: {
                username: { label: 'Username', type: 'text' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                // 1) ค้นหาผู้ใช้
                const user = await prisma.user.findUnique({
                    where: { username: credentials?.username },
                })
                if (!user) return null

                // 2) ตรวจรหัสผ่าน
                const ok = await bcrypt.compare(credentials!.password, user.password)
                if (!ok) return null

                // 3) คืนข้อมูล user (PrismaAdapter จะจัดการ mapping ให้)
                return {
                    id: user.u_id,        // ใช้คอลัมน์จริงจาก DB เป็น id
                    username: user.username,
                    role: user.role,
                    name: user.name,
                }
            },
        }),
    ],

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = (user as any).id
                token.username = (user as any).username
                token.role = (user as any).role
                token.name = (user as any).name

            }
            return token
        },
        async session({ session, token }) {
            session.user = {
                ...(session.user || {}),
                id: token.id as string,
                username: token.username as string,
                role: token.role as string,
                name: token.name as string,
            }
            return session
        },

    },
    secret: process.env.NEXTAUTH_SECRET,
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }