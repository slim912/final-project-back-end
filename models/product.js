import mongoose from "mongoose";

const productSchema = mongoose.Schema({
    title : {
        type: String,
        required : true
    },
    description: String,
    price:{
        type:Number,
        required: true
    },
    category:{
        type:String,
        required : true,
        uppercase:true
    },
    imgUr1:{
        type:String,
        default:'https://camarasal.com/wp-content/uploads/2020/08/default-image-5-1.jpg'
    },
    stock:{
        type:Number,
        default: 1
    },
    rating:{
        type:Number,
        default : 0 , 
        validate:(r)=> r>=0 && r <= 5
    },
})

export default mongoose.model('Product',productSchema)