import express from 'express'
import loginRoute from './routes/logingRoute.js'
import cors from 'cors'
import dotenv from 'dotenv'

import homeRout from './routes/homeRoute.js'

const app = express()
dotenv.config()
app.set('view engine', 'ejs')
app.set('views', 'view')

app.use(express.urlencoded( ))
app.use(express.json())
app.use(cors())



app.use(homeRout)

app.use(loginRoute)

const PORT = process.env.PORT
app.listen(PORT, ()=>{
    console.log(`server http://localhost:${PORT}`)
})