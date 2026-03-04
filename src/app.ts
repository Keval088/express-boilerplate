import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import routes from './routes';
import { errorHandler } from './middlewares/error.middleware';
import { config } from './config';
import { globalLimiter } from './middlewares/rateLimit.middleware';

const app: Application = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(globalLimiter);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Routes
app.use('/api', routes);

// Health Check
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'UP', message: 'Server is healthy', env: config.env });
});

// Error handling middleware
app.use(errorHandler);

export default app;
