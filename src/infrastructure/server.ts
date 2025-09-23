import express, { Application } from "express";
import dotenv from "dotenv";
import errorHandler from "../core/middleware/errorHandler";
import connectDb from "../core/config/dbConnection";
import contactRoutes from "../modules/contacts/presentation/contactRoutes";
import userRoutes from "../modules/users/presentation/userRoutes";
import cors from "cors";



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

app.use(cors({
    origin: "http://localhost:5173", // frontend’in URL’si
    credentials: true,              // cookie veya auth header kullanıyorsan
}));

// Global hata yakalayıcı middleware
app.use(errorHandler);

// Sunucuyu başlat
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
