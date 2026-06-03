import express from 'express'
import {env} from '../config/env.service.js'
import {databaseconnection} from './database/connection.js'
import userrouter from './modules/auth/auth.controller.js'
import bookrouter from './modules/booking/boooking.controller.js'
import { errorMiddleware } from './middlewares/error.middleware.js'

export const bootstrap=()=>{
const app=express()
app.use(express.json())
databaseconnection()
app.use('/auth',userrouter)
app.use('/booking',bookrouter)
app.get('/quiz',(req,res)=>{
    res.json({message:'welcome to quiz'})
})
app.use(errorMiddleware)
app.listen(env.port,()=>{
    console.log(`server is running on port ${env.port}`)
})
}