import mongoose from 'mongoose';

const bookschema= new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
   userid:{
    type:mongoose.Schema.Types.ObjectId,
   },
   status:{
    type:String,
   },
   bookingdate:{
    type:Date
   },createdAt:{
    type:Date,
  
   }
})

export const bookmodel=mongoose.model('booking',bookschema);