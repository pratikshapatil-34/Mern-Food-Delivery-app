import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import reservationRouter from "./routes/reservationRoute.js";
import { errorMiddleware } from "./error/error.js";
import dbConnection  from "./database/dbconnection.js"

const app = express();

dotenv.config({ path: "./config/config.env" });

app.use(cors());

// VERY IMPORTANT
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
dbConnection();
app.use("/api/v1/reservation", reservationRouter);

app.use(errorMiddleware);

export default app;