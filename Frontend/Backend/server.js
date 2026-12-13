import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";
import userRouter from './routes/User.js';
const app = express();
const PORT = process.env.PORT || 8080;
app.use(express.urlencoded({ extended: true }))
app.use(express.json());

app.use(express.json()); 
app.use(cors({ origin: (process.env.CLIENT_URL || "http://localhost:5173").split(",") }));

app.use("/api", chatRoutes);
app.listen(process.env.PORT || 8080, () => {
    console.log(`server running on ${PORT}`);
    connectDB();
});

const connectDB = async() => {
    try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected with Database!");
        console.log("Connected with Database!");
    } catch(err) {
        console.log("Failed to connect with Db", err);
    }
}

