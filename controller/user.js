import user from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
  const { name, email, password } = req.body;
  bcrypt
    .hash(password, 10)
    .then((hash) => {
      user
        .create({ name, email, password: hash })
        .then((user) => res.json("sucess"))
        .catch((err) => res.json(err));
    })
    .catch((err) => res.json(err));
};


export const signin = async (req,res) =>{
   
    const {email,password} = req.body;

    user.findOne({email: email})
     .then(user => {
        if(user) {
            bcrypt.compare(password, user.password, (err, response)=>{
                if(response){
                   const token = jwt.sign({email: user.email, role: user.role}, process.env.JWT, {expiresIn: "1d"} )
                   res.cookie('token', token)
                   return res.json({status: "success", role: user.role})
                }else{
                    return res.json("the password is incorrect")
                }
            })
        } else{
            return res.json("no record existed")
        }
     })

};