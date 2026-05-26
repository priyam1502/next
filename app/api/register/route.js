
import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";
import bcrypt from "bcryptjs";
import dns from "dns";

dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4']);
export async function POST(req){

  try{

    await connectDB();

    const body = await req.json();

    const existingUser = await User.findOne({
      email: body.email
    });

    if(existingUser){
      return Response.json({
        message:"User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(
      body.password,
      10
    );

    await User.create({
      name: body.name,
      email: body.email,
      password: hashedPassword
    });

    return Response.json({
      message:"User registered successfully"
    });

  }catch(error){

    return Response.json({
      message:"Registration failed"
    });
  }
}
