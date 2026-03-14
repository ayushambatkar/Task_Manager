import { connect } from 'mongoose';

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/task_manager';
  console.log('Connecting to MongoDB... uri: ', uri);
  try {
    await connect(uri, {
        dbName: 'task_manager',
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

export default connectDB;
