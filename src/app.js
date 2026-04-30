import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './api/v1/config/mongo.config.js';
import rutasGenerales from './api/v1/routes/index.js';
import { errorMiddleware } from './api/v1/middleware/error.middleware.js';

dotenv.config();

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use(rutasGenerales);
app.use(errorMiddleware);

export default app;