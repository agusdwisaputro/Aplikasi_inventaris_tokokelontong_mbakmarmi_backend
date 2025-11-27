import express from "express";
import {
  getUsers,
  getUser,
  postUser,
  patchUser,
  deleteUser,
} from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.get("/", getUsers);
userRouter.get("/:id", getUser);
userRouter.post("/", postUser);

userRouter.patch("/:id", patchUser);
userRouter.delete("/id", deleteUser);

export default userRouter;
