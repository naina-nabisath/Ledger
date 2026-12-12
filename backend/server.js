import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import detailRouter from './src/Router/itemsRouter.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/test', (req, res)=>{
    res.json({
        message: "Backend Connected Successfully"
    })
})

mongoose.connect(process.env.MONGO_URI)

.then(()=>{
    console.log("MONGO DB Connected");
})

.catch((error)=>{
    console.log("MongoDB Connection error: ", error.message);
})

app.use('/api/items', detailRouter);

const port = process.env.PORT;

app.listen(port, () => {
    console.log(`Server running...`);
}); 