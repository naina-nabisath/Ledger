import mongoose from "mongoose";

const detailSchema = new mongoose.Schema(
    {
        id: {
            type: Number,
            required: true
        },
        date:{
            type: Date,
            required: true
        },
        credit:{
            type: Number,
            default: 0
        },
        debit:{
            type: Number,
            default: 0
        },
        quantity:{
            type: Number,
            default: 0
        },
        bank:{
            type: String,
            default: 0
        }, 
    }, {
            timestamps: true
        }
)

const Details = mongoose.model("Details", detailSchema);

export default Details;