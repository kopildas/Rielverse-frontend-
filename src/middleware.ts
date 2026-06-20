// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

interface TokenValidationResult {
  user: boolean;
  role: string;
}

async function isTokenValid(token: string): Promise<TokenValidationResult | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_TEST_SERVER}/api/auth/observer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) return null;
    return (await res.json()) as TokenValidationResult;
  } catch {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const cookieRole = request.cookies.get('role')?.value;
  const quoteStepId = request.cookies.get('quote_step_id')?.value;
  const userEmail = request.cookies.get('user_email')?.value;
  const url = request.nextUrl;
  const pathname = url.pathname;

  const protectedRoots = ['/car', '/employee', '/dashboard'];
  const isProtected = protectedRoots.some(
    (r) => pathname === r || pathname.startsWith(`${r}/`)
  );

  /** Store invitedproposal cookie */
  if (pathname === '/car/qoute/confirmation' && url.searchParams.has('invitedproposal')) {
    const invitedProposalId = url.searchParams.get('invitedproposal');
    console.log("cleanRedirectValue ",url.searchParams)
    const response = NextResponse.next();

    response.cookies.set('invitedproposal', invitedProposalId ?? '', {
      httpOnly: false,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    });


    return response;
  }

  if (!isProtected) return NextResponse.next();

  //  no token → send ONLY pathname to login
  if (!token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Token validation
  const tokenResult = await isTokenValid(token);

  //  invalid token → login with ONLY pathname
  if (!tokenResult || !tokenResult.user || tokenResult.role !== cookieRole) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);

    const redirect = NextResponse.redirect(loginUrl);

    ['token','user_email','cookieRole','role','quote_step_data','quote_step_id']
      .forEach(name => redirect.cookies.set(name, '', { expires: new Date(0), path: '/' }));

    return redirect;
  }

  const next = NextResponse.next();
  next.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  next.headers.set('Pragma', 'no-cache');
  next.headers.set('Expires', '0');

  const cameFromDashboardQuotes = url.searchParams.get('from') === 'dashboard-quotes';

  /** Step-based redirect logic stays unchanged */
  if (pathname === '/car' && quoteStepId && cameFromDashboardQuotes) {
    const apiPath = `/api/service/get-quote-step-upload/${quoteStepId}?user=${encodeURIComponent(
      userEmail ?? ''
    )}`;

    const apiRes = await fetch(`${process.env.NEXT_PUBLIC_TEST_SERVER}${apiPath}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (!apiRes.ok) return next;

    const stepData = await apiRes.json();

    const step: number | undefined = stepData?.step?.step;
    const duePremium: boolean | undefined = stepData?.step?.data?.duePremium;

    let destination: string | null = null;

    if (step === 1) {
      destination = duePremium ? '/car/qoute/confirmation' : '/car/qoute';
    } else if (step === 2 || step === 3) {
      destination = '/car/qoute/confirmation';
    } else if (step === 4) {
      destination = '/car/qoute/confirmation';
    }

    if (!destination) return next;

    const destUrl = new URL(destination, request.url);
    if (destUrl.pathname === pathname) return next;

    const redirect = NextResponse.redirect(destUrl);

    redirect.cookies.set('quote_step_data', JSON.stringify(stepData), {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
    });

    return redirect;
  }

  return next;
}

export const config = {
  matcher: ['/car/:path*', '/employee/:path*', '/dashboard/:path*'],
};
