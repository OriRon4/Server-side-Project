const express = require('express');
const connectDB = require('./config/db');

const app = express();
connectDB();

// Middleware
app.use(express.json());

// Simple request logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

// Import routers
const userRouter = require('./routers/user.router');
const roleRouter = require('./routers/role.router');
const userRoleRouter = require('./routers/userRole.router');

// Use routers
app.use('/users', userRouter);
app.use('/roles', roleRouter);
app.use('/user-roles', userRoleRouter);

// Test route
app.get('/', (req, res) => {
  res.send('Server is running 🚀');
});

// 404 handler (returns JSON)
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

// Global error handlers to make crashes visible in logs
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});
