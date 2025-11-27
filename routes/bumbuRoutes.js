import express from "express";
import {
  getBumbus,
  getBumbu,
  postBumbu,
  patchBumbu,
  deleteBumbu,
  getTotalAssetKeseluruhan,
  exportBumbuToPDF, // ✅ Tambahkan
} from "../controllers/bumbuController.js";

const bumbuRouter = express.Router();

bumbuRouter.get("/", getBumbus);
bumbuRouter.get("/totalasset", getTotalAssetKeseluruhan);
bumbuRouter.get("/export/pdf", exportBumbuToPDF);
bumbuRouter.get("/:id", getBumbu);

bumbuRouter.post("/", postBumbu);
bumbuRouter.patch("/:id", patchBumbu);

bumbuRouter.delete("/:id", deleteBumbu);

export default bumbuRouter;
