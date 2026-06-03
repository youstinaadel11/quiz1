import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { usermodel } from '../../database/models/user.model.js'
import { env } from '../../../config/env.service.js'

export const register=async(data)=>{
    let {fullname,email,password}=data
    let hashedpassword=await bcrypt.hash(password,10)
    let addeduser=await usermodel.insertOne({fullname,email,password:hashedpassword})
if(addeduser){
        return {message:"user added successfully", user: addeduser}
}
else{
    return {message:"something went wrong"}
}
}

export const login=async(data)=>{
    let {email,password}=data
    let userdata=await usermodel.findOne({email})
    if(!userdata){
        return {message:"email not found"}
    }
    const ismatched=await bcrypt.compare(password,userdata.password)
    console.log(ismatched)
    if(ismatched){
        if(!env.jwt_key){
            throw new Error('Missing JWT secret. Set jwt_key in config/.env')
        }
        let token=await jwt.sign({id:userdata._id},env.jwt_key,{expiresIn:'1h'})
        return {message:'login success',token}
    }
    else{
    return {message:"password is incorrect"}
    }
}
