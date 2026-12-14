import 'dotenv/config';
import connectdb from './database.js';
import express from 'express';
import cors from 'cors';
import router from './routes/businessRoutes.js';
connectdb();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/businesses', router)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Sever is running on http://localhost:${PORT}`)
});