export const dashboardLogin = (req,res)=>{
 res.json({
  msg: 'Welcom to dashboard',
  user: req.user
 })
}