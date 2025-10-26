
import { NextResponse, type NextRequest } from 'next/server';
import { verifyAuth } from './lib/auth';

const unauthenticatedRoutes = ['/login', '/signup'];
const adminRoutes = ['/admin', '/admin/books', '/admin/users', '/admin/transactions'];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Allow static files and API routes to pass through
  if (pathname.startsWith('/_next/') || pathname.startsWith('/api/') || pathname.startsWith('/static/')) {
    return NextResponse.next();
  }

  const verifiedToken = await verifyAuth(req).catch(() => null);

  // If user is trying to access a login/signup page but is already logged in, redirect to home
  if (verifiedToken && unauthenticatedRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL('/', req.url));
  }
  
  // If user is not logged in and tries to access a protected page, redirect to login
  if (!verifiedToken && !unauthenticatedRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // If user is logged in, check for admin route access
  if (verifiedToken) {
    // If a regular user tries to access an admin route, redirect to their dashboard
    if (verifiedToken.role !== 'ADMIN' && adminRoutes.some(p => pathname.startsWith(p))) {
      return NextResponse.redirect(new URL('/dashboard', req.url));
    }

    // If an admin user tries to access the general user dashboard, redirect to the admin dashboard
    if (verifiedToken.role === 'ADMIN' && pathname === '/dashboard') {
        return NextResponse.redirect(new URL('/admin', req.url));
    }
  }


  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
