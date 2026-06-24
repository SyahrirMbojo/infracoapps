import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const pathAuth = ["/auth"];
const pathAuthLogin = ["/auth/login"];

export async function middleware(request: NextRequest) {
  const urlreq = request.url;
  const reqURL = new URL(urlreq);
  const pathname = reqURL.pathname;

  const routeAuth = pathAuth.includes(pathname);
  if (routeAuth) {
    return NextResponse.redirect(new URL("/auth/login", urlreq));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|images|favicon.ico).*)"],
};
