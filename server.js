import dotenv from 'dotenv';
import express from 'express';
import connectDB from './config/dbConfig.js';
import authRoutes from './routes/authRoutes.js';
import billRoutes from './routes/billRoutes.js';
import historyRoutes from './routes/historyRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import { startCronJobs } from './services/cronService.js';


dotenv.config();
console.log(process.env.EMAIL_USER);
console.log(process.env.EMAIL_PASS);

const app = express();
app.use(express.json());
connectDB();

app.use('/auth',authRoutes);
app.use('/bills', billRoutes);
app.use('/history' , historyRoutes);
app.use('/notifications', notificationRoutes);
startCronJobs();


const PORT = process.env.PORT || 5000;
app.listen(PORT ,()=>console.log(`Server is running on PORT ${PORT}`));