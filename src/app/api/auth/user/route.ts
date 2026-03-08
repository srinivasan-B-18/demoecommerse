import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export const GET = async (req:NextRequest) => {
    try{

        const token = req.cookies.get("token")?.value;

        if(!token){
            return NextResponse.json({message:"unauthorized"},{status:401});
        }

        const decode = jwt.verify(token,process.env.JWT_SECRET!);
        console.log(decode,"decode");

        return NextResponse.json(decode,{status:200});

    }catch(error:any){
        return NextResponse.json({message:error.message},{status:500});
    }
}