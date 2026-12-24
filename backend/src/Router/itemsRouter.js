import express from 'express';
import { addDetails, deleteDetails, getDetails, updateDetails } from "../Controller/itemsController.js";

const detailRouter = express.Router();

detailRouter.post("/add", addDetails);
detailRouter.get("/get", getDetails);
detailRouter.put("/update/:id", updateDetails);
detailRouter.delete("/delete/:id", deleteDetails);

export default detailRouter;