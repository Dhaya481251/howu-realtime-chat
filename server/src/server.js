import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import cookieParser from 'cookie-parser';
import connectDB  from './config/database.js';
import authRoutes from '../src/routes/authRoutes.js'
const port = process.env.PORT;
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors());

await connectDB();

app.use('/api/auth',authRoutes)

app.listen(port,() => {
    console.log('server started running')
})