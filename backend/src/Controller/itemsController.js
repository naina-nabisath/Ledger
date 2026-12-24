
import Details from "../Model/itemsModel.js";

const addDetails = async (req, res) => {
    try {
        const lastRecord = await Details.findOne()
            .sort({ id: -1 });

        const nextId = (lastRecord?.id || 0) + 1;

        const newDetails = await Details.create({
            ...req.body,
            id: nextId
        });

        return res.status(201).json({
            message: "Record saved successfully",
            data: newDetails
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const getDetails = async (req, res)=>{
    try{
        const details = await Details.find().sort({ createdAt: -1 });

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

const updateDetails = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedDetails = await Details.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedDetails) {
            return res.status(404).json({
                message: "Record not found"
            });
        }

        return res.status(200).json({
            message: "Details updated successfully",
            data: updatedDetails
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const deleteDetails = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await Details.findByIdAndDelete(id);

        if (!deleted) {
            return res.status(404).json({
                message: "Record not found"
            });
        }

        return res.status(200).json({
            message: "Record deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

export { addDetails, getDetails, updateDetails, deleteDetails };
