import express from "express";
import {
  getSembakos,
  getSembako,
  postSembako,
  patchSembako,
  deleteSembako,
  getTotalAssetKeseluruhan,
  exportSembakoToPDF
} from "../controllers/sembakoController.js";

const sembakoRouter = express.Router();

sembakoRouter.get("/", getSembakos);
sembakoRouter.get("/totalasset", getTotalAssetKeseluruhan);
sembakoRouter.get("/:id", getSembako);
sembakoRouter.get("/export/pdf", exportSembakoToPDF);


sembakoRouter.post("/", postSembako);
sembakoRouter.patch("/:id", patchSembako);

sembakoRouter.delete("/:id", deleteSembako);

export default sembakoRouter;
