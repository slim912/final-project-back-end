import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import cors from 'cors'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'

dotenv.config()

mongoose.connect(process.env.MONGO_URI)
  .then((res) => console.log('👍connected to database'))
  .catch(err => console.log('🗑️failed to connect to db',err))

const app = express()

app.use(express.json())
app.use(cors())

app.use((req,res,next)=>{
    console.log(req.method, req.path)
    next()
})

app.use('/users',userRouter)
app.use('/products',productRouter)

app.use((req,res)=>{
    res.send('invalid path or method')
})

app.listen(process.env.PORT, ()=> console.log(`👍server is running on http://localhost:${process.env.PORT}/`))