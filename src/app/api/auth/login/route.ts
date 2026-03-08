import userSchema from "@/model/user.schema";
import { connectDB } from "@/utils/db";
import { generateToken } from "@/utils/token";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server"

export const POST = async (req:NextRequest) => {
    try{

        await connectDB();

        const { email, password } = await req.json();

        if(!email || !password) {
            return NextResponse.json({message:"fill all fildes"},{status:400});
        };
        
        const userExites = await userSchema.findOne({email});

        if(!userExites){
            return NextResponse.json({message:"invalid email"},{status:400})
        };

        const comparePass = await bcrypt.compare(password,userExites.password);

         if(!comparePass){
            return NextResponse.json({message:"invalid password"},{status:400})
        };

        const res = NextResponse.json({message:"login success"},{status:200});
        res.cookies.set("token",generateToken(userExites),{
            httpOnly:true,
            secure:true,
            sameSite:"strict",
            maxAge:24*60*60*1000
        });
        return res;

    }catch(error:any){
        return NextResponse.json({message:error.message},{status:500});
    }
};