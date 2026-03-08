import { NextRequest, NextResponse } from "next/server";

export const proxy = (req: NextRequest) => {
    const token = req.cookies.get("token");
    const publicPaths = ["/auth/login", "/auth/register"];
    const path = req.nextUrl.pathname;

    if(token && publicPaths.includes(path)){
        return NextResponse.redirect(new URL("/",req.url));
    }

    if(!token && publicPaths.includes(path)){
        return NextResponse.redirect(new URL("/auth/login",req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*"]
}
