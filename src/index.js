import express from 'express';
import {PORT} from './config.js';
import userRoutes from './routes/user.routes.js';
import morgan from 'morgan';
const app=express();
app.use(morgan('dev'));
app.use(express.json());
app.listen(PORT);
app.use(userRoutes);

console.log(`Server running on port ${PORT}`);  