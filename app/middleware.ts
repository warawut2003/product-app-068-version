import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { getToken } from 'next-auth/jwt'


export async function middleware(req : NextRequest) {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET})
    const { pathname } = req.nextUrl

    if(pathname.startsWith('/dashboard') && !token) {
        return NextResponse.redirect(new URL('/login', req.url))
    }

    if(pathname.startsWith('/admin') || pathname.startsWith('/api/users')){
        if(!token) return NextResponse.redirect(new URL('/login', req.url))
        if (token.role !== 'admin') return NextResponse.redirect(new URL('/unauthorized', req.url))
    }

    return NextResponse.next()
}

export const config = {
 matcher: ['/dashboard/:path*', '/admin/:path*', '/api/users/:path*'],
}