import mongoose from 'mongoose'
import {env} from '../../config/env.service.js'

export const databaseconnection=async()=>{
mongoose.connect(env.databaseurl).then(()=>{
    console.log('database is connected')
}).catch((err)=>{
    console.log(err)
})
}