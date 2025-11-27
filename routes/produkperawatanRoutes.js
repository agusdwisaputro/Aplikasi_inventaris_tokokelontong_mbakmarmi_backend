import express from "express";
import {
  getProdukperawatans,
  getProdukperawatan,
  postProdukperawatan,
  patchProdukperawatan,
  deleteProdukperawatan,
  getTotalAssetKeseluruhan,
  exportProdukperawatanToPDF
} from "../controllers/produkperawatanController.js";

const produkperawatanRouter = express.Router();

produkperawatanRouter.get("/", getProdukperawatans);
produkperawatanRouter.get("/totalasset", getTotalAssetKeseluruhan);
produkperawatanRouter.get("/:id", getProdukperawatan);
produkperawatanRouter.get("/export/pdf", exportProdukperawatanToPDF);


produkperawatanRouter.post("/", postProdukperawatan);
produkperawatanRouter.patch("/:id", patchProdukperawatan);

produkperawatanRouter.delete("/:id", deleteProdukperawatan);

export default produkperawatanRouter;
