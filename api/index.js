//C:\Users\parni\Desktop\PaperPulse\api\index.js
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import userRoutes from './routes/user.route.js';
import authRoutes from './routes/auth.route.js';
import postRoutes from './routes/post.route.js';
import paperRoutes from './routes/paper.route.js'; // Paper-related routes
import cookieParser from 'cookie-parser';

dotenv.config();

// Connect to MongoDB

mongoose.connect('mongodb://localhost:27017/paperpulse', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  connectTimeoutMS: 50000, // Increase the timeout as needed
})
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('Could not connect to MongoDB:', err));

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:5173', credentials: true })); 
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/papers', paperRoutes);
app.use('/api/user', userRoutes);
app.use('/api/post', postRoutes);

// Server
app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${process.env.PORT || 3000}`);
});
