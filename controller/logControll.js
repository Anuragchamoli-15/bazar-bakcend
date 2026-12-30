import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
const userData = [{id: 1,name:'anurag',email:'anurag12@gmail.com', password:'$2b$10$r5DEYUW/3KIMe9.ORbFO7.hbtviuV8SqKhCvWzZuhO/IcjGXjzQvm'}]

export const logControll = async (req,res)=>{    
    const {email, password} = req.body
    
    let isUser = userData.find(i => i.email === email)
    if(!isUser){
        return res.json({
            msg:"user not found",
            status: true
        })
    }
    
     
    
    // let pass = await bcrypt.hash('anurag22',10)
    // console.log(pass)
    
    let isPass = await bcrypt.compare(password,isUser.password )
    
    if(!isPass){
        return   res.json({
            msg:"Password incorect",
            status: true
        })
        
    }
    const token = jwt.sign(
        {userId: isUser.id,
          role: 'Admin'
        },
        process.env.JWT_SECRET,
        {expiresIn: '1d'}
    )
   
    const decoded = jwt.decode(token)
    console.log(decoded)

     return res.json({
        msg:"User found welcom to Dashboard",
        status: true,
        report : 'ok',
        token:token,
        userData
    })

}

 