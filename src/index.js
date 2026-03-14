import express, { json } from 'express';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';
import errorHandler from './middleware/errorHandler.js';
import dotenv from 'dotenv';
import winston from 'winston';
import morgan from 'morgan';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(json());
app.use(morgan('dev'));
app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);

app.use(errorHandler);

app.get('/', (req, res) => {
  res.send('Yea its yet another task manager for teams!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
