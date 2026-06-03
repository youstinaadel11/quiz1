import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { bookmodel } from '../../database/models/booking,model.js'
import { env } from '../../../config/env.service.js'



export const createbooking = async (data, userid) => {
    let { title, bookingdate } = data
    if (new Date(bookingdate) < new Date()) {
        return { message: "booking date cannot be in the past" }
    }
    let addedbooking = await bookmodel.insertOne({ title, bookingdate, userid })
    if (addedbooking) {
        return { message: "booking added successfully", booking: addedbooking }
    } else {
        return { message: "something went wrong" }
    }
}


export const getmybookings=async(userid)=>{
    let mybookings=await bookmodel.find({userid})
    return  {message: "bookings retrieved successfully", bookings: mybookings}
    
}

export const getbookingbyid=async(id,userid)=>{
    let booking=await bookmodel.findOne({_id:id, userid})
    if(booking){
        return {message: "booking retrieved successfully", booking}
    }else{
        return {message: "booking not found"}
    }
}


export const updatebooking=async(id,userid,data)=>{
    let booking=await bookmodel.findOne({_id:id, userid})
    if(!booking){
        return {message: "booking not found"}
    }
    if(booking.status==="canceled"){
        return {message: "canceled bookings cannot be updated"}
    }
    let {title, bookingdate}=data
    if (new Date(bookingdate) < new Date()) {
        return { message: "booking date cannot be in the past" }
    }
    booking.title=title
    booking.bookingdate=bookingdate
    await booking.save()
    return {message: "booking updated successfully", booking}
}

// Cancel Booking
// Endpoint
// DELETE /api/bookings/:id
// Rules
// Instead of deleting the document:
// status = "cancelled";
// Soft delete approach is required

export const cancelbookig=async(id,userid)=>{
    let booking=await bookmodel.findOne({_id:id, userid})
    if(!booking){
        return {message: "booking not found"}
    }
    if(booking.status==="canceled"){
        return {message: "booking is already canceled"}
    }
    booking.status="canceled"
    await booking.save()
    return {message: "booking canceled successfully", booking}
}