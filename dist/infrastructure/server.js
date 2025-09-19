"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const errorHandler_1 = __importDefault(require("../core/middleware/errorHandler"));
const dbConnection_1 = __importDefault(require("../core/config/dbConnection"));
// Ortam değişkenlerini yükle
dotenv_1.default.config();
// Veritabanına bağlan
(0, dbConnection_1.default)();
const app = (0, express_1.default)();
// Portu belirle
const port = process.env.PORT || 5001;
// JSON istekleri parse et
app.use(express_1.default.json());
// Route'ları ekle
app.use("/api/contacts", require("../modules/contacts/presentation/contactRoutes").default);
app.use("/api/users", require("../modules/users/presentation/userRoutes").default);
// Global hata yakalayıcı middleware
app.use(errorHandler_1.default);
// Sunucuyu başlat
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
//# sourceMappingURL=server.js.map