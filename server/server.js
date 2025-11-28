// STEP 1
  
import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'


dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

//base route
app.get('/', (req,res)=> res.json({message: 'Auth server running'}));

//auth routes 
app.use('/api/auth', authRoutes);

//error handler 
app.use((err, req, res , next)=>{
    console.error(err.stack);
    res.status(500).json({ message:"server error"});
});

const PORT = process.env.PORT || 5000;
app.listen(PORT , ()=> console.log(`Server i running on port ${PORT}`));

     