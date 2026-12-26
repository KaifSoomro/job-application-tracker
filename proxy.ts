import { NextRequest, NextResponse } from "next/server";
import getUser from "./lib/getUser";

export default async function proxy(request: NextRequest){
    const user = await getUser();

    const isDashboardPage = request.nextUrl.pathname.startsWith("/dashboard");

    if(isDashboardPage && !user){
        return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    return NextResponse.next();
}