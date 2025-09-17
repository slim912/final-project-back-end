import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name :{
        type:String,
        required : true
    },
     email :{
        type:String,
        required : true,
        unique : true
    },
    password : {
        type:String,
        required : true,
        validate : (pwd) =>pwd.length >=6

    },
     isAdmin :{
        type:Boolean,
        default: false
    },
    birthDate : Date ,
    createAt: {
        type: Date ,
        default: new Date()
    }

})

export default mongoose.model('User',userSchema)
