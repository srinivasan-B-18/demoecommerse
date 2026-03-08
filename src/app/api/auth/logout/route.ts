import { NextResponse } from "next/server";

export const GET = async () => {
    try{
         const response = NextResponse.json({ message: "Logout success" },{status:200});

        response.cookies.set("token", "", {
            httpOnly: true,
            expires: new Date(0)
        });

        return response;
    }catch(error){
        return NextResponse.json({message:error},{status:500})
    }
};