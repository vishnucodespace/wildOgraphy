// server.js
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import 'dotenv/config';
import userRoutes from './routes/userRoutes.js';
import postRoutes from './routes/postRoutes.js';

const app = express();
const PORT = process.env.PORT || 0;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Health Check Route
app.get('/', (req, res) => {
  res.send('WildOgraphy Backend is Running!');
});

// Use the routes
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${server.address().port}`);
});
server.on('error', (err) => {
  console.error('Server error:', err);
});
