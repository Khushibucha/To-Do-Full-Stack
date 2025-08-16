import { Router } from "express";
import { authoriseRoles, verifyJWT } from "../middlewares/auth.middleware.js";
import { createTodo, deleteTodo, getAllTodos, getTodoById, getTodosByUserId, updateTodo } from "../controllers/todo.controller.js";

const router = Router();

router.route("/create")
    .post(verifyJWT, createTodo)

router.route("/")
    .get(verifyJWT, getTodosByUserId)

router.route("/all")
    .get(verifyJWT, authoriseRoles("ADMIN"), getAllTodos)
    
router.route("/:id")
    .get(verifyJWT, authoriseRoles("ADMIN"), getTodoById)

router.route("/:id")
    .put(verifyJWT, updateTodo) 

router.route("/:id")
    .delete(verifyJWT, deleteTodo)


export default router

