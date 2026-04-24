
import  jwt  from 'jsonwebtoken';

export const verifyUdashboard = (req, res, next) =>{

    const token = req.cookies.token;

    if(!token){
          return res.json("token is missing")
    }else{
        jwt.verify(token, process.env.JWT, (err, decoded)=>{
            if(err){
                return res.json("token is not valid")
            }else{
                if(decoded.role === "user"){
                    next()
                }else{
                    res.json("not user")
                }
            }
        })
    }

}