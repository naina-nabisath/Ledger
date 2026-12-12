import express from 'express';
import { addDetails, getDetails } from "../Controller/itemsController.js";

const detailRouter = express.Router();

detailRouter.post("/add", addDetails);
detailRouter.get("/get", getDetails);

export default detailRouter;