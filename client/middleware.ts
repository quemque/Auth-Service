import { NextRequest, NextResponse } from 'next/server'

const AUTH_PAGES = ['/login', '/register']
const HOME_PAGE = '/'

const SESSION_COOKIE_NAME = process.env.SESSION_NAME ?? 'session'

export function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl

	const isAuthPage = AUTH_PAGES.some(
		page => pathname === page || pathname.startsWith(`${page}/`)
	)

	if (!isAuthPage) {
		return NextResponse.next()
	}

	const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)

	if (sessionCookie?.value) {
		return NextResponse.redirect(new URL(HOME_PAGE, request.url))
	}

	return NextResponse.next()
}

export const config = {
	matcher: ['/login', '/login/:path*', '/register', '/register/:path*']
}
