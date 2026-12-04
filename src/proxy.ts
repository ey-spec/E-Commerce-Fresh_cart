import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const protectedRoutes = ["/cart", "/wishlist", "/checkout", "/allorders"];
const authRoutes = ["/login", "/register"];

const matches = (pathname: string, routes: string[]) =>
  routes.some((r) => pathname === r || pathname.startsWith(`${r}/`));

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const mytoken = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
    secureCookie: process.env.NODE_ENV ==="production",
  });
  

  const token = mytoken?.routeToken

  // Guest trying to open a protected page -> send to login
  if (!token && matches(pathname, protectedRoutes)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Logged-in user trying to open login/register -> send home
  if (token && matches(pathname, authRoutes)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/cart/:path*",
    "/wishlist/:path*",
    "/checkout/:path*",
    "/allorders/:path*",
    "/login",
    "/register",
  ],
};
