import { NextRequest, NextResponse } from 'next/server';
import { uniqid } from './utils/utils';

export async function middleware(request: NextRequest) {

    const response = NextResponse.next()

    if (!request.cookies.has('session')) {
        const uniq = uniqid()
        response.cookies.set({
            name: 'session',
            value: uniq,
            path: '/',
        })
    }

    const url = new URL(request.url);
    const origin = url.origin;
    const pathname = url.pathname;
    response.headers.set('x-url', request.url);
    response.headers.set('x-origin', origin);
    response.headers.set('x-pathname', pathname);

    if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') {
        return response
    }

    if (url.protocol === 'http:' || !url.hostname.startsWith('www.')) {
        url.protocol = 'https:'
        url.hostname = 'www.' + url.hostname.replace(/^www\./, '')
        return NextResponse.redirect(url, 301)
    }

    return response
}

export const config = {
    // Match only internationalized pathnames
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|apple-touch-icon.png|favicon.svg|logo.svg|images/books|icons|manifest|flags|images|assets|img|js).*)'
    ]
};