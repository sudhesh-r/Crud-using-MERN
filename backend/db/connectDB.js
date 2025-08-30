import mongoose from "mongoose";

// MongoDB Connection
const connectDB = async () => {
  await mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("MongoDB Connected");
    })
    .catch((err) => {
      console.log(`Error in connectDB : ${err}`);
    });
};

export default connectDB;
