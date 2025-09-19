"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.currentUser = exports.loginUser = exports.registerUser = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const userModel_1 = __importDefault(require("../infrastructure/userModel"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
//@desc Register a user
//@route POST /api/users/register
//@access public
const registerUser = (0, express_async_handler_1.default)(async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        res.status(400);
        throw new Error("All fields are mandatory");
    }
    const userAvailable = await userModel_1.default.findOne({ email });
    if (userAvailable) {
        res.status(400);
        throw new Error("User already registered!");
    }
    //Hash Password
    const hashedPassword = await bcrypt_1.default.hash(password, 10);
    const user = await userModel_1.default.create({
        username,
        email,
        password: hashedPassword,
    });
    if (user) {
        res.status(201).json({ _id: user.id, email: user.email });
    }
    else {
        res.status(400);
        throw new Error("User data is not valid.");
    }
});
exports.registerUser = registerUser;
//@desc Login user
//@route POST /api/users/login
//@access public
const loginUser = (0, express_async_handler_1.default)(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        res.status(400);
        throw new Error("All fields are mandatory");
    }
    const user = await userModel_1.default.findOne({ email });
    //compare password with hashedpassword
    if (user && (await bcrypt_1.default.compare(password, user.password))) {
        const accessToken = jsonwebtoken_1.default.sign({
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
            }
        }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
        res.status(200).json({ accessToken });
    }
    else {
        res.status(401);
        throw new Error("Email or password is not valid");
    }
});
exports.loginUser = loginUser;
//@desc Current user
//@route GET /api/users/current
//@access private
const currentUser = (0, express_async_handler_1.default)(async (req, res) => {
    if (!req.user) {
        res.status(401);
        throw new Error("Not authorized");
    }
    res.json({ user: req.user });
});
exports.currentUser = currentUser;
//# sourceMappingURL=userController.js.map