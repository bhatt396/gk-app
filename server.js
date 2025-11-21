
import express from 'express';
import mongoose from 'mongoose';
import gkRoutes from './routes/gkRoutes.js';
import connectDB from './config/db.js';
import cors from 'cors';

import dotenv from 'dotenv';
dotenv.config();


const app=express();
const PORT=process.env.PORT || 5000;
app.use(express.json()); //middleware to parse json request body

//connect to database

connectDB();


app.use(cors());


//routes
app.use('/api/gk',gkRoutes);



app.get("/", (req, res) => {
  res.send(`
    <h1>Welcome to GK App</h1>
    <p>Access your GK questions:</p>
    <ul>
      <li><a href="/api/gk/all">View all questions as PDF</a></li>
      <li><a href="/api/gk/random">View a random question as PDF</a></li>
      <li><a href="/api/gk/download">Download all questions as PDF</a></li>
    </ul>
  `);
});


app.listen(PORT,()=>{   
    console.log(`Server is running on port ${PORT}`);
}
);
