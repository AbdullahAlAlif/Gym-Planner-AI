import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import { profileRouter } from './routes/profile';
import { planRouter } from './routes/plan';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(cookieParser());
app.use(express.json());

//api routes
app.use('/api/profile', profileRouter);
app.use('/api/plan', planRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});