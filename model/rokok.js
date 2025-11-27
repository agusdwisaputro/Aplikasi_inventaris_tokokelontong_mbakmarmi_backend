import { DataTypes } from "sequelize";
import db from "../config/db.js";
import suplier from "./suplier.js";

const rokok = db.define(
  "rokok",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    namabarang: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    ukuran: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    jumlahbarang: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: "Jumlah barang harus berupa angka",
        },
      },
    },
    harga: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: { msg: "Harga harus berupa angka" },
        min: { args: [1], msg: "Harga minimal 1" },
      },
    },
    totalharga: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    suplierId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "supliers", // harus sesuai nama tabel
        key: "id",
      },
    },
    total_asset: {
      type: DataTypes.VIRTUAL,
      get() {
        const jumlahbarang = this.getDataValue("jumlahbarang");
        const harga = this.getDataValue("harga");
        return jumlahbarang * harga;
      },
      set() {
        throw new Error("total_asset tidak bisa diubah langsung.");
      },
    },
  },
  {
    tableName: "rokoks",
    timestamps: true,
  }
);

// Hitung totalharga sebelum create/update
rokok.beforeCreate((item) => {
  item.totalharga = item.harga * item.jumlahbarang;
});
rokok.beforeUpdate((item) => {
  item.totalharga = item.harga * item.jumlahbarang;
});

// Relasi: rokok milik satu suplier
rokok.belongsTo(suplier, { foreignKey: "suplierId" });

export default rokok;
