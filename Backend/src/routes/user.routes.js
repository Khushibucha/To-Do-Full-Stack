import { Router } from "express";
import { deleteUser, getAllUsers, getCurrentUser, loginUser, logoutUser, registerUser } from "../controllers/user.controller.js";
import { authoriseRoles, verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register")
    .post(registerUser)

router.route("/login")
    .post(loginUser)

router.route("/logout")
    .post(logoutUser)

router.route("/me")
    .get(verifyJWT, getCurrentUser)

router.route("/all")
    .get(verifyJWT, authoriseRoles("ADMIN"), getAllUsers)

router.route("/:id")
    .delete(verifyJWT, authoriseRoles("ADMIN"), deleteUser)


export default router

