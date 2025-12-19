import express from "express";
import { createUser, deleteUser, getuserById, getUsers, updateUser } from "../controllers/user.controller.js";

import { verifyToken } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

router.post("/users", createUser); // open (registration)
router.get("/users", getUsers);
router.get("/users/:id", verifyToken, getuserById);
router.put("/users/:id", verifyToken, updateUser);
router.delete("/users/:id", verifyToken, authorizeRoles("admin"), deleteUser);

export default router;