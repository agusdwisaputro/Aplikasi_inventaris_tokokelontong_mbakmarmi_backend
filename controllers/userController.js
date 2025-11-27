import { usermodel } from "../model/userModels.js";
import { Sequelize, Op } from "sequelize";

export const getUsers = async (req, res, next) => {
  try {
    const response = await usermodel.findAll();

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

export const getUser = async (req, res, next) => {
  try {
    const userId = Number(req.params.id);
    const response = await usermodel.findOne({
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

export const postUser = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    console.log(req.body);
    if (!username || !password) {
      throw new Error("Data tidak komplit!");
    }
    const exist = await usermodel.findOne({
      where: Sequelize.or({ username }, { password }),
    });
    if (exist) {
      throw new Error("User Sudah ada!");
    }
    const response = await usermodel.create({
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

export const patchUser = async (req, res, next) => {
  try {
    const userId = Number(req.params.id);
    const { username, password } = req.body;
    if (!username && !password) {
      throw new Error("Tidak bisa mengupdate data tanpa ada inputan");
    }

    const exist = await usermodel.findOne({
      where: {
        id: userId,
      },
    });

    if (!exist) {
      throw new Error(`user dengan id=${userId} tidak ada`);
    }

    await usermodel.update(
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

export const deleteUser = async (req, res, next) => {
  try {
    const userId = Number(req.params.id);
    const exist = await usermodel.findOne({
      where: {
        id: userId,
      },
    });
    if (!exist) {
      throw new Error("User yang akan dihapus tidak tersedia");
    }
    await usermodel.destroy({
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
