import express from "express";
import {
  getSupliers,
  getSuplierById,
  createSuplier,
  updateSuplier,
  deleteSuplier,
} from "../controllers/suplierController.js";

const SuplierRouter = express.Router();

SuplierRouter.get("/", getSupliers);
SuplierRouter.get("/:id", getSuplierById);
SuplierRouter.post("/", createSuplier);
SuplierRouter.put("/:id", updateSuplier);
SuplierRouter.delete("/:id", deleteSuplier);

export default SuplierRouter;
