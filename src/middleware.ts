import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const sessionToken = request.cookies.get('sessionToken')?.value;
  const { pathname } = request.nextUrl;

  // 1. Identify context (Admin, Professional, Client)
  const isAdminPath = pathname.startsWith('/dashboard/admin');
  const isProfPath = pathname.startsWith('/dashboard/profissional');
  const isClientPath = pathname.startsWith('/dashboard/cliente') || pathname.startsWith('/documentos') || pathname.startsWith('/processos');

  // 2. Simple Mock session check (in the absence of a real JWT decoder in local middleware)
  // In a real production app, we would verify the JWT signature here.
  const userRoleCookie = request.cookies.get('userRole')?.value;

  // Protect Dashboard Routes
  if (isAdminPath || isProfPath || isClientPath) {
    if (!sessionToken) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    // Role-based authorization
    if (isAdminPath && userRoleCookie !== 'ADMIN') {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    if (isProfPath && userRoleCookie !== 'PROFISSIONAL') {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    if (isClientPath && userRoleCookie !== 'CLIENTE' && userRoleCookie !== 'PROFISSIONAL' && userRoleCookie !== 'ADMIN') {
      // Professionals and Admins can often see client data for management
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/documentos/:path*',
    '/processos/:path*',
  ],
};
