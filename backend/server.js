import dotenv from "dotenv";
dotenv.config();
import express from "express";
import connectDB from "./Utils/Db_Connect.js";

const app = express();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    connectDB();
    console.log(`Server running on port ${PORT}`);
})