import bcrypt from "bcrypt";
// ...existing code...
import prisma from "../lib/prisma.js";




export const login= (req,res)=>{

  
console.log(req.body);
}


// ...existing code...
export const register = async (req,res)=>{

    const {username,email,password } = req.body;

    try{
    const hashPassword = await bcrypt.hash(password,10);
    console.log(hashPassword);
      
    const newUser = await prisma.user.create({   // changed: add await
        data:{
            username,
            email,
            password: hashPassword,                // changed: use schema field 'password'
        }

    });
console.log(newUser);
res.status(201).json(newUser);                   // changed: send response


}catch(err){
    console.log(err);
    res.status(500).json({message:"Could not register user"}); // changed: send error response

}

}
// ...existing code...

export const logout = (req,res)=>{

    console.log("register end point");

}