// import { auth } from "@/lib/auth"
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export default function proxy(request: NextRequest) {
    // Add headers to prevent caching sensitive dashboard pages
    // This stops the browser 'Back' button from showing data after logout (bfcache)
    const response = NextResponse.next();
    
    if (request.nextUrl.pathname.startsWith('/dashboard')) {
        response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
        response.headers.set('Pragma', 'no-cache');
        response.headers.set('Expires', '0');
    }

    return response;
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
