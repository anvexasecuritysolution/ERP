import dotenv from "dotenv";
dotenv.config();

import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from'./routes/authRoutes.js';
import adminRoutes from "./routes/adminRoutes.js";
import organizationRoutes from "./routes/organizationRoutes.js";

const app = express()

app.use(cors({
  origin: process.env.CLIENT_URL,
}))

app.use(express.json())
app.use('/api/auth', authRoutes)
app.use("/api/admin", adminRoutes);
app.use("/api/organizations", organizationRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Anvexa API is running' })
})

const startServer = async () => {
  await connectDB()

  app.listen(process.env.PORT || 5000, () => {
    console.log(`Server running on port ${process.env.PORT || 5000}`)
  })
}

startServer()