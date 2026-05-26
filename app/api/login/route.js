
import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req){

  try{

    await connectDB();

    const body = await req.json();

    const user = await User.findOne({
      email: body.email
    });

    if(!user){
      return Response.json({
        message:"User not found"
      });
    }

    const isMatch = await bcrypt.compare(
      body.password,
      user.password
    );

    if(!isMatch){
      return Response.json({
        message:"Invalid password"
      });
    }

    const token = jwt.sign(
      {
        id:user._id
      },
      process.env.JWT_SECRET,
      {
        expiresIn:"7d"
      }
    );

    return Response.json({
      message:"Login successful",
      token
    });

  }catch(error){

    return Response.json({
      message:"Login failed"
    });
  }
}
