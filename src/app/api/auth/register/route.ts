import userSchema from "@/model/user.schema";
import { connectDB } from "@/utils/db";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server"

export const POST = async (req:NextRequest) => {
    try{

        await connectDB();

        const { name, email, password } = await req.json();

        if(!name || !email || !password) {
            return NextResponse.json({message:"fill all fildes"},{status:400});
        };
        
        const userExites = await userSchema.findOne({email});

        if(userExites){
            return NextResponse.json({message:"email is alraedy taken"},{status:400})
        };

        const hashPass = await bcrypt.hash(password,10);

        const newUser = await userSchema.create({
            name, email, password:hashPass
        });

        return NextResponse.json({message:"register success"},{status:200});

    }catch(error:any){
        return NextResponse.json({message:error.message},{status:500});
    }
};