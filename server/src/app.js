import express from 'express'; 
import cors from 'cors';
import { ENV } from './lib/ENV.js';
import { errorMiddleware } from './middlewares/error.middleware.js';
import cookieParser from 'cookie-parser'

//Routes
import authRoutes from './routes/auth.route.js';
import todoRoutes from './routes/todo.route.js';
import adminRoutes from './routes/admin.route.js';

const app = express();

app.use(cors({
  origin: "http://localhost:5173", 
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  credentials: true,
}))

app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())

app.use((req, res, next) => {
  console.log("INCOMING REQUEST:", req.method, req.url);
  next();
});

app.use('/api/v1/auth',authRoutes);
app.use('/api/v1/todo', todoRoutes);
app.use('/api/v1/admin', adminRoutes);

app.use(errorMiddleware);

export default app;