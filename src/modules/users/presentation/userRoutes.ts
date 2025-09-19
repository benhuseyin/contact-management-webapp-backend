import express from "express"
import { registerUser, loginUser, currentUser } from "./userController"
import validateToken from "../../../core/middleware/validateTokenHandler";

const router = express.Router();

router.post("/register", registerUser)

router.post("/login", loginUser)

router.get("/current", validateToken, currentUser)

export default router;