const express = require("express");
const connectDb = require("./core/config/dbConnection.js")
const errorHandler = require("./core/middleware/errorHandler.js");
const dotenv = require("dotenv").config();

connectDb();
const app = express();

const port = process.env.PORT || 5001;


app.use(express.json())
app.use("/api/contacts", require("./src/modules/contacts/presentation/contactRoutes.js"))
app.use("/api/users", require("./src/modules/users/presentation/userRoutes.js"))

app.use(errorHandler)

app.listen(port,()=>{
    console.log(`Server running on port ${port}`)
})