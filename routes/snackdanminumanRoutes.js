import express from "express";
import {
  getSnackdanminumans,
  getSnackdanminuman,
  postSnackdanminuman,
  patchSnackdanminuman,
  deleteSnackdanminuman,
  getTotalAssetKeseluruhan,
  exportSnackdanminumanToPDF
} from "../controllers/snackdanminumanController.js";

const snackdanminumanRouter = express.Router();

snackdanminumanRouter.get("/", getSnackdanminumans);
snackdanminumanRouter.get("/totalasset", getTotalAssetKeseluruhan);
snackdanminumanRouter.get("/:id", getSnackdanminuman);
snackdanminumanRouter.get("/export/pdf", exportSnackdanminumanToPDF);


snackdanminumanRouter.post("/", postSnackdanminuman);
snackdanminumanRouter.patch("/:id", patchSnackdanminuman);

snackdanminumanRouter.delete("/:id", deleteSnackdanminuman);

export default snackdanminumanRouter;
