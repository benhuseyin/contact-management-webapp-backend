const express = require("express");
const { registerUser, loginUser, currentUser } = require("./userController");
const validateToken = require("../../../../core/middleware/validateTokenHandler");

const router = express.Router();

router.post("/register",registerUser)

router.post("/login",loginUser)

router.get("/current", validateToken, currentUser)

module.exports = router;