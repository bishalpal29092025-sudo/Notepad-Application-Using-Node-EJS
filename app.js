import express from 'express';
import momgoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

const app = express();

const PORT = 5001;

app.listen(PORT, () => {
    console.log("Server running on http://localhost:5001");
})

//0pxHL8kVxWB810ea
// bishalpal29092025_db_user
//mongodb+srv://bishalpal29092025_db_user:0pxHL8kVxWB810ea@cluster0.ceuwvqh.mongodb.net/?appName=Cluster0

