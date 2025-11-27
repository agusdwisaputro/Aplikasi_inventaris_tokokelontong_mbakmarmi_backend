import express from "express";
import {
  getGass,
  getGas,
  postGas,
  patchGas,
  deleteGas,
  getTotalAssetKeseluruhan,
  exportGasToPDF
} from "../controllers/gasController.js";

const gasRouter = express.Router();

gasRouter.get("/", getGass);
gasRouter.get("/totalasset", getTotalAssetKeseluruhan);
gasRouter.get("/export/pdf", exportGasToPDF);
gasRouter.get("/:id", getGas);

gasRouter.post("/", postGas);
gasRouter.patch("/:id", patchGas);

gasRouter.delete("/:id", deleteGas);

export default gasRouter;