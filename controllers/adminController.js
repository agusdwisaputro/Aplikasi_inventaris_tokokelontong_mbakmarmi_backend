import { adminmodel } from "../model/adminModels.js";
import { Sequelize, Op } from "sequelize";

export const getAdmins = async (req, res, next) => {
  try {
    const response = await adminmodel.findAll();

    if (!response) {
      throw new Error("Belum ada user");
    }

    return res.status(200).send({
      data: response,
    });
  } catch (error) {
    next(error);
  }
};

export const getAdmin = async (req, res, next) => {
  try {
    const userId = Number(req.params.id);
    const response = await adminmodel.findOne({
      where: {
        id: userId,
      },
    });

    if (!response) {
      throw new Error("User tidak ditemukan");
    }

    return res.status(200).send({
      data: response,
    });
  } catch (error) {
    next(error);
  }
};

export const postAdmin = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    console.log(req.body);
    if (!username || !password) {
      throw new Error("Data tidak komplit!");
    }
    const exist = await adminmodel.findOne({
      where: Sequelize.or({ username }, { password }),
    });
    if (exist) {
      throw new Error("User Sudah ada!");
    }
    const response = await adminmodel.create({
      username,
      password,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return res.status(200).send(response);
  } catch (error) {
    next(error);
  }
};

export const patchAdmin = async (req, res, next) => {
  try {
    const userId = Number(req.params.id);
    const { username, password } = req.body;
    if (!username && !password) {
      throw new Error("Tidak bisa mengupdate data tanpa ada inputan");
    }

    const exist = await adminmodel.findOne({
      where: {
        id: userId,
      },
    });

    if (!exist) {
      throw new Error(`user dengan id=${userId} tidak ada`);
    }

    await adminmodel.update(
      {
        username: username || exist.username,
        password: password || exist.password,
      },
      {
        where: {
          id: userId,
        },
      }
    );

    return res.status(200).send({
      message: "Sukses mengupdate user",
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAdmin = async (req, res, next) => {
  try {
    const userId = Number(req.params.id);
    const exist = await adminmodel.findOne({
      where: {
        id: userId,
      },
    });
    if (!exist) {
      throw new Error("User yang akan dihapus tidak tersedia");
    }
    await adminmodel.destroy({
      where: {
        id: userId,
      },
    });
    return res.status(200).send({
      message: `Sukses menghapus user ${exist.namabarang}`,
    });
  } catch (error) {
    next(error);
  }
};
