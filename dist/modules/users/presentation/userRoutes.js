"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const userController_1 = require("./userController");
const validateTokenHandler_1 = __importDefault(require("../../../core/middleware/validateTokenHandler"));
const router = express_1.default.Router();
router.post("/register", userController_1.registerUser);
router.post("/login", userController_1.loginUser);
router.get("/current", validateTokenHandler_1.default, userController_1.currentUser);
module.exports = router;
//# sourceMappingURL=userRoutes.js.map