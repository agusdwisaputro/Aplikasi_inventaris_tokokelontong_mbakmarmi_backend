import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import userRoutes from "../backend/routes/userRoutes.js";
import loginuserRouter from "./routes/loginuserRoutes.js";
import adminRoutes from "../backend/routes/adminRoutes.js";
import loginadminRoutes from "./routes/loginadminRoutes.js";
//import barangRoutes from "./routes/barangRoutes.js";
import bumbuRoutes from "./routes/bumbuRoutes.js";
import gasRoutes from "./routes/gasRoutes.js";
import produkperawatanRoutes from "./routes/produkperawatanRoutes.js";
import produkrumahtanggaRoutes from "./routes/produkrumahtanggaRoutes.js";
import rokokRoutes from "./routes/rokokRoutes.js";
import sembakoRoutes from "./routes/sembakoRoutes.js";
import snackdanminumanRoutes from "./routes/snackdanminumanRoutes.js";
import SuplierRoutes from "./routes/suplierRoutes.js";

const app = express();
const PORT = 8080;
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use("/users", userRoutes);
app.use("/login", loginuserRouter);
app.use("/admin", adminRoutes);
app.use("/loginadmin", loginadminRoutes);
app.use("/bumbu", bumbuRoutes);
app.use("/gas", gasRoutes);
app.use("/produkperawatan", produkperawatanRoutes);
app.use("/produkrumahtangga", produkrumahtanggaRoutes);
app.use("/rokok", rokokRoutes);
app.use("/sembako", sembakoRoutes);
app.use("/snackdanminuman", snackdanminumanRoutes);
app.use("/suplier", SuplierRoutes);


app.use((err, req, res, next) => {
  return res.status(503).json({
    message: err.message,
  });
});

app.listen(PORT, () =>
  console.log(`server berjalan dengan baik di port : ${PORT}...`)
);
