const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb+srv://oriron06_db_user:Oo1234oO@cluster0.g7imxuz.mongodb.net/';
    await mongoose.connect(uri, { dbName: 'server-project-ori' });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('Mongo connection error:', err.message);
    console.error(err);
    process.exit(1);
  }
};

module.exports = connectDB;
