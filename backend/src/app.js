import express from "express";
import { createServer } from "node:http";

import dotenv from "dotenv";
import { Server } from "socket.io";

import mongoose from "mongoose";
import { connectToSocket } from "./controllers/socketManager.js";

import cors from "cors";
import userRoutes from "./routes/users.routes.js";

// load environment variables from backend/.env
dotenv.config();

const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.set("port", (process.env.PORT || 8000))
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

const start = async () => {
    // Use MONGO_URI from environment with a safe local fallback
    const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/zoom";

    const connectionDb = await mongoose.connect(mongoUri, { dbName: process.env.MONGO_DBNAME || undefined });

    console.log(`MONGO Connected DB Host: ${connectionDb.connection.host}`)
    server.listen(app.get("port"), () => {
        console.log(`LISTENING ON PORT ${app.get("port")}`)
    });

}



start();