import  jwt  from 'jsonwebtoken';





export const verifyUser = (req, res, next) =>{







    const token = req.cookies.token;

    if(!token){
        return res.json("token is missing")
    } else {
        jwt.verify(token, process.env.JWT, (err, decoded) =>{
            if(err){
                return res.json("error with token")
            } else {
                if(decoded.role === "admin"){
                    next()
                } else {
                    return res.json("not admin")
                }
            }
        })
    }
    
}