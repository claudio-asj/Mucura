import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Simple middleware to protect private routes
  // In a real app, you'd verify the Firebase token here.
  // For this MVP, we'll rely on client-side protection for simplicity,
  // but we can add a basic check if a session cookie exists.
  
  const isAuthPage = request.nextUrl.pathname.startsWith('/login') || 
                     request.nextUrl.pathname.startsWith('/register');
  const isPublicPage = request.nextUrl.pathname === '/';
  
  // Example: check for a custom cookie we might set on login
  // const session = request.cookies.get('session');
  
  // if (!session && !isAuthPage && !isPublicPage) {
  //   return NextResponse.redirect(new URL('/login', request.url));
  // }
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|manifest.json).*)'],
};
