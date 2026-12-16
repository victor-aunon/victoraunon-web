import { NextResponse, type NextRequest } from 'next/server';
import { resolveI18nRoute } from 'src/i18n/routing';

export function proxy(request: NextRequest): NextResponse {
  const decision = resolveI18nRoute(request.nextUrl.pathname);

  if (decision.action === 'redirect') {
    const url = request.nextUrl.clone();
    url.pathname = decision.destination;
    return NextResponse.redirect(url, decision.status);
  }

  if (decision.action === 'rewrite') {
    const url = request.nextUrl.clone();
    url.pathname = decision.destination;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|images|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\..*).*)',
  ],
};
