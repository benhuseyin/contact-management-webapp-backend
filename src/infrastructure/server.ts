import express, { Application } from "express";
import dotenv from "dotenv";
import errorHandler from "../core/middleware/errorHandler";
import connectDb from "../core/config/dbConnection";
import contactRoutes from "../modules/contacts/presentation/contactRoutes";
import userRoutes from "../modules/users/presentation/userRoutes";


// Ortam değişkenlerini yükle
dotenv.config();

// Veritabanına bağlan
connectDb();

const app: Application = express();

// Portu belirle
const port: number | string = process.env.PORT || 5001;

// JSON istekleri parse et
app.use(express.json());

// Route'ları ekle
app.use("/api/contacts", contactRoutes);
app.use("/api/users", userRoutes);

// Global hata yakalayıcı middleware
app.use(errorHandler);

// Sunucuyu başlat
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
