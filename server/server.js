const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const morgan = require('morgan');
const colors = require('colors');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db');
const connectCloudinary = require('./config/cloudinary');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Connect to Cloudinary
connectCloudinary();

// Route files
const auth = require('./routes/authRoutes');
const records = require('./routes/recordRoutes');
const access = require('./routes/accessRoutes');

const app = express();

// Body parser
app.use(express.json());

// Cookie parser
app.use(cookieParser());

// Static folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Set security headers
app.use(helmet());

// Enable CORS
app.use(cors({
    origin: process.env.CLIENT_URL || 'https://hospitalrecordmanagement.onrender.com',
    credentials: true,
}));

// Mount routers
app.use('/api/auth', auth);
app.use('/api/records', records);
app.use('/api/access', access);

const PORT = process.env.PORT || 5000;

const server = app.listen(
  PORT,
  console.log(
    `Server running in ${process.env.NODE_ENV} mode on port ${PORT}`
  )
);

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});
