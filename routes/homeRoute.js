import express from 'express'
import {dashboardLogin,} from '../controller/homeControll.js'
import authorization from '../middleware/auth.js'

const homeRout = express.Router()


homeRout.get('/dashboard/admin', authorization,dashboardLogin)


export default homeRout