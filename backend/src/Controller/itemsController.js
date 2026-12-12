
import Details from "../Model/itemsModel.js";

const addDetails = async (req, res) => {
    try {
        const details = await Details.create({
            date: req.body.date,
            credit: req.body.credit,
            debit: req.body.debit,
            bank: req.body.bank,
            quantity: req.body.quantity
        });

        res.status(201).json({
            message: "Details added successfully",
            data: details
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getDetails = async (req, res)=>{
    try{
        const details = await Details.find();

        res.status(201).json({
            message: "Details are fetched",
            data: details
        });
    } catch(error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export { addDetails, getDetails };
