import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Transaction from './Models/itemsModel.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)

.then(()=>{
    console.log("MONGO DB Connected");
})

.catch(()=>{
    console.log("Connection Error");
})

app.get('/api/test', (req, res) => {
    res.json({
        message: "Bismi Sanitary Ledger Connected Succesfully"
    })
});

const port = process.env.PORT;

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});