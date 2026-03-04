import app from './app';
import { config } from './config';

const PORT = config.port;

const server = app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT} in ${config.env} mode`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason: Error) => {
  console.log(`Error: ${reason.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});
