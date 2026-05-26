// backend/src/server.ts
import 'dotenv/config';
import app from './app';
import connectDB from './config/db';
import { configureCloudinary } from './config/cloudinary';
const dns = require("dns")

dns.setServers(["8.8.4.4", "8.8.8.8"])

const PORT = process.env.PORT || 5000;

const startServer = async (): Promise<void> => {
  // Connect to MongoDB
  await connectDB();

  // Configure Cloudinary
  configureCloudinary();

  // Start Express server
  app.listen(PORT, () => {
    console.log(`\n🚀 ModelForge API running on http://localhost:${PORT}`);
    console.log(`📡 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🔗 Frontend URL: ${process.env.FRONTEND_URL}\n`);
  });
};

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
