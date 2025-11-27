import { Sequelize } from "sequelize";

export const db = new Sequelize("inventaris_toko_klontong", "root", "agus123", {
  host: "localhost",
  port: "3306",
  dialect: "mysql",
});

export default db;
