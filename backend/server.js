import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./db/connectDB.js";
import itemRoutes from "./routes/todoitem.routes.js";

dotenv.config();
const app = express();

// Middleware to use routes
app.use(express.json()); // Middleware for parsing JSON requests
app.use(cors());
app.use("/api/todos", itemRoutes);

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`Server running on port -->> ${port}`);
  connectDB(); // MongoDB Connection
});
