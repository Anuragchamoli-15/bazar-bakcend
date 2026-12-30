import express from 'express'
import { logControll,} from '../controller/logControll.js'

const loginRoute = express.Router()


loginRoute.post('/admin/login', logControll)


export default loginRoute