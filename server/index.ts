import express, { Request, Response } from "express";
import cors from "cors";
import userRoutes from "./src/routes/userRoutes.js";
import mongoose from "mongoose";

const PORT = 3000;

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', userRoutes);

app.get("/", (request: Request, response: Response) => {
  response.status(200).send("Hello Duel");
});

let statusMongo = 'disconnected';

try { 
  await mongoose.connect("mongodb://localhost:27017/duel-challenge");
  statusMongo = 'connected';
} catch (error) {
  console.error("MongoDB connection error:", error);
}

app
  .listen(PORT, () => {
    console.log("Server running at PORT: ", PORT);
    console.log("MongoDB status: ", statusMongo);
  })
  .on("error", (error) => {
    throw new Error(error.message);
  });
