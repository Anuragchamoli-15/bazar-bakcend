import jwt from 'jsonwebtoken'

function authorization (req,res,next){
 
    let token = req.header.authorization

    if(!token){
      return  res.status(401).json({
            msg: 'Token not Found'
        })
    }

    jwt.verify(token , process.env.JWT_SECRET,(err, decode)=>{
        if(err){
            res.status(401).json(
               {msg: 'token invalid'}
            )
        }

        req.user = decode
        next()
    })
  
}

export default authorization