import express from "express";
import {
  getRokoks,
  getRokok,
  postRokok,
  patchRokok,
  deleteRokok,
  getTotalAssetKeseluruhan,
  exportRokokToPDF
} from "../controllers/rokokController.js";

const rokokRouter = express.Router();

rokokRouter.get("/", getRokoks);
rokokRouter.get("/totalasset", getTotalAssetKeseluruhan);
rokokRouter.get("/:id", getRokok);
rokokRouter.get("/export/pdf", exportRokokToPDF);


rokokRouter.post("/", postRokok);
rokokRouter.patch("/:id", patchRokok);

rokokRouter.delete("/:id", deleteRokok);

export default rokokRouter;
