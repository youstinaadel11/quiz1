import {Router} from 'express'
import jwt from 'jsonwebtoken'
import { cancelbookig, createbooking, getbookingbyid, getmybookings, updatebooking } from './bookin.service.js'
import { auth } from '../../middlewares/auth.middleware.js'
const router =Router()

router.post('/createbooking', auth, async (req, res) => {
    let addedbooking = await createbooking(req.body, req.user.id)
    res.json(addedbooking)
})

router.get('/getmybookings', auth, async (req, res) => {
    let userid = req.user.id
    let mybookings = await getmybookings(userid)
    res.json(mybookings)
})

router.get('/getbookingbyid/:id', auth, async (req, res) => {
    let userid = req.user.id
    let id=req.params.id
    let booking = await getbookingbyid(id,userid)
    res.json(booking)
})

router.put('/updatebooking/:id',auth,async(req,res)=>{
    let userid = req.user.id
    let id=req.params.id
    let data=req.body
    let updatedbooking=await updatebooking(id,userid,data)
    res.json(updatedbooking)
})

router.delete('/cancelbooking/:id',auth,async(req,res)=>{
    let userid = req.user.id
    let id=req.params.id
    let canceledbooking=await cancelbookig(id,userid)
    res.json(canceledbooking)
})

export default router



