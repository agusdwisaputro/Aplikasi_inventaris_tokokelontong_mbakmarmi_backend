import { usermodel } from "../model/userModels.js";

export const postUser = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      throw new Error("Silahkan masukkan data login");
    }
    const userExist = await usermodel.findOne({
      where: {
        username,
        password,
      },
    });
    if (!userExist) {
      throw new Error("Username atau password yang anda masukkan salah");
    }
    return res.status(200).send({ message: "Success login" });
  } catch (error) {
    next(error);
  }
};
