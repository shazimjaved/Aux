import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { cookies } from 'next/headers';

// This is a simplified, mock middleware for demonstration.
// A real implementation would use Firebase Admin SDK to verify the token.

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const cookieStore = cookies();
  const token = cookieStore.get('auth-token')?.value;
  const userRole = cookieStore.get('user-role')?.value || '';

  // Let static files and API routes pass through without checks
  if (pathname.startsWith('/_next') || pathname.startsWith('/api') || pathname.startsWith('/static') || pathname.endsWith('.ico') || pathname.endsWith('.png')) {
    return NextResponse.next();
  }

  const isAuthPage = pathname === '/login' || pathname === '/signup';

  // --- Admin Route Protection ---
  if (pathname.startsWith('/admin')) {
    if (!token || userRole !== 'super-admin') {
      const url = req.nextUrl.clone();
      url.pathname = '/login';
      url.searchParams.set('redirectedFrom', pathname);
      return NextResponse.redirect(url);
    }
  }

  // --- Redirect logged-in users away from auth pages ---
  if (isAuthPage && token) {
    const url = req.nextUrl.clone();
    if (userRole === 'super-admin') {
      url.pathname = '/admin';
    } else {
      url.pathname = '/dashboard';
    }
    return NextResponse.redirect(url);
  }
  
  // --- Protect dashboard routes ---
  if (pathname.startsWith('/dashboard') && !token) {
     const url = req.nextUrl.clone();
      url.pathname = '/login';
      url.searchParams.set('redirectedFrom', pathname);
      return NextResponse.redirect(url);
  }


  return NextResponse.next();
}

export const config = {
  // Apply middleware to all routes except the ones explicitly ignored above
  matcher: ['/((?!api|_next/static|static|favicon.ico|sw.js).*)'],
};
