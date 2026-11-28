import express from 'express';
import cors from 'cors';
import mongoose from "mongoose";
import { connectDB } from './config/db.js';
import foodrouter from './routes/foodroute.js';
import dotenv from 'dotenv';



dotenv.config();


//app config
const app = express();
const port = process.env.PORT || 8000;

mongoose.connection.on('error', (error) => {
    console.error('Mongoose connection error:', error.name, error.code || '');
});



//middlewares
app.use(express.json());
app.use(cors());
// Connect before accepting requests so database-backed routes are ready.
const startServer = async () => {
    try {
        await connectDB();
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (error) {
        const errorName = error instanceof Error ? error.name : "Unknown error";
        const errorCode = error instanceof Error && typeof error.code === 'string'
            ? error.code
            : '';
        console.error(
            "Failed to connect to MongoDB. Check MONGO_URI, DNS/network access, and database access:",
            errorName,
            errorCode
        );
        process.exitCode = 1;
    }
};

//api endpoints
app.use('/api/food', foodrouter);
app.use('/images', express.static('uploads')); // Serve static files from the 'uploads' directory

app.get('/', (req, res) => {
    res.send('Hello World!');
});

startServer();
