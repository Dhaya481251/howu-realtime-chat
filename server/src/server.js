import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import connectDB  from './config/database.js';

const port = process.env.PORT;
const app = express();

app.use(express.json());
app.use(cors());

await connectDB();
app.get('/',(req,res) => {
    res.send('HowU API is running')
})

app.listen(port,() => {
    console.log('server started running')
})