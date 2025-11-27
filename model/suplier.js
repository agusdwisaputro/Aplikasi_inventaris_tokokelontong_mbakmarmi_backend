import { DataTypes } from "sequelize";
import db from "../config/db.js";

const Suplier = db.define("suplier", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nama: {
    type: DataTypes.STRING,
    allowNull: false
  },
  telepon: {
    type: DataTypes.STRING,
    allowNull: true
  },
  alamat: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  timestamps: true,
  tableName: "supliers"
});

export default Suplier;
