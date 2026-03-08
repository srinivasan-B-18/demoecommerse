import mongoose from "mongoose"

export const connectDB = async () => {
    try{

        const conn = await mongoose.connect(process.env.MONGODB_URI! as string);
        console.log(conn.connection.host);

    }catch(error){
        return error
    }
};

