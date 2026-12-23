import express from 'express';
import authRoutes from './routes/auth.route.js';
import messageRoutes from './routes/message.route.js';
import {connectDB} from "./lib/db.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
const port = process.env.port;

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/auth',authRoutes);
app.use('/api/message',messageRoutes);

app.listen(port,()=>{
    console.log('App is running.')
    connectDB();
})