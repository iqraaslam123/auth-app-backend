import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';


const app = express();
connectDB();
// app.use(cors({
//  origin: process.env.FRONTEND_URL,
//  credentials: true
// }));
// app.use(cors({
//   origin: function (origin, callback) {
//     if (!origin || /^http:\/\/localhost:\d+$/.test(origin)) {
//       callback(null, true);
//     } else {
//       callback(new Error('Not allowed by CORS'));
//     }
//   },
//   credentials: true
// }));
app.use(cors({
  origin: 'https://auth-app-frontend-amber.vercel.app',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use('/api/auth', authRoutes);
app.get('/', (req, res) => res.send('API is running...'));
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));