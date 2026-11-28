import { NextResponse } from 'next/server'
import type { NextRequest, ProxyConfig } from 'next/server'
import { getSession } from './auth/auth'


export default async function proxy(request: NextRequest) {

    const pathname = request.nextUrl.pathname.replace(/\/$/, '')
    if (pathname === '/auth' || pathname.startsWith('/auth/')) {
        return NextResponse.next()
    }

    const session = await getSession()
    if (!session) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
    }

    return NextResponse.next()
}

export const config: ProxyConfig = {
    matcher: [
        '/',
        '/library/:path*',
    ],
}