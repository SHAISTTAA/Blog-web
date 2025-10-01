import express, { Request, Response } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import config from './config';
import userRoutes from './routes/userRoutes';
import postRoutes from './routes/postRoutes';

// Initialize express app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Logging in development mode
if (config.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

// Upload directory
const __dirname = path.resolve();
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Handle production
if (config.NODE_ENV === 'production') {
  // Set static folder
  app.use(express.static(path.join(__dirname, '..', '..', 'frontend', 'build')));

  // Any route that is not api will be redirected to index.html
  app.get('*', (req: Request, res: Response) => {
    res.sendFile(path.resolve(__dirname, '..', '..', 'frontend', 'build', 'index.html'));
  });
} else {
  app.get('/', (req: Request, res: Response) => {
    res.send('API is running...');
  });
}

// Connect to MongoDB
const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(config.MONGO_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

connectDB();

// Start server
const PORT = config.PORT;
app.listen(PORT, () => {
  console.log(`Server running in ${config.NODE_ENV} mode on port ${PORT}`);
});