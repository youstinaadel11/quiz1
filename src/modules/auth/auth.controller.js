
import {Router} from 'express'
import jwt from 'jsonwebtoken'
import { login, register } from './auth.service.js'

const router =Router()

router.post('/register',async(req,res)=>{
    let addeduser=await register(req.body)
res.json(addeduser)
})


router.post('/login',async(req,res)=>{
      let addeduser=await login(req.body)
      res.json(addeduser)
})










export default router