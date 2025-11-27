import express from "express";
import {
  getProdukrumahtanggas,
  getProdukrumahtangga,
  postProdukrumahtangga,
  patchProdukrumahtangga,
  deleteProdukrumahtangga,
  getTotalAssetKeseluruhan,
  exportProdukrumahtanggaToPDF
} from "../controllers/produkrumahtanggaController.js";

const produkrumahtanggaRouter = express.Router();

produkrumahtanggaRouter.get("/", getProdukrumahtanggas);
produkrumahtanggaRouter.get("/totalasset", getTotalAssetKeseluruhan);
produkrumahtanggaRouter.get("/:id", getProdukrumahtangga);
produkrumahtanggaRouter.get("/export/pdf", exportProdukrumahtanggaToPDF);


produkrumahtanggaRouter.post("/", postProdukrumahtangga);
produkrumahtanggaRouter.patch("/:id", patchProdukrumahtangga);

produkrumahtanggaRouter.delete("/:id", deleteProdukrumahtangga);

export default produkrumahtanggaRouter;
