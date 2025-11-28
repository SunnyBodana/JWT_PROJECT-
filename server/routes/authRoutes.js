//routes/ authRoutes.js;
// STEP 4
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/UserUser.js';
import {protect} from '../middleware/authMiddleware.js';

const router = express.Router();

// Register 
router.post('/register',async(req,res)=>{
    try{
        const { name , email, password} = req.body;
        if(!name || !email || !password) return res.status(400).json({message: 'All fields requird'});

        const exists = await User.findOne({email});
        if(exists) return res.status(400).json({message: 'Email already registered '})

        const hashed = await bcrypt.hash(password,10);
        const user = await User.create({name, email, password:hashed });

        //Return minimal usr info( do NOT send password)
        res.status(201).json({message: 'User registered',user :{id: user._id, name : user.name , email: user.email} })
    }catch(err){
        console.error('Register error:', err.message);
        res.status(500).json({message: 'Server error'});
    }
})

//Login

router.post('/login' , async (req,res)=>{
    try{
        const {email , password} = req.body;
        if(!email || !password) return res.status(400).json({message : 'Email and password required'});

        const user = await User.findOne({email});
        if(!user) return res.status(400).json({message: "Invalid credentials"});

        const isMatch = await bcrypt.compare(password , user.password)
        if(!isMatch) return res.status(400).json({message : 'Invalid credentials'});

        const payload = {id: user._id, email:user.email};
        const token = jwt.sign(payload , process.env.JWT_SECRET , {expiresIn : '1d'});
        
        res.json({message:'Login successful', token, user:{id:user._id, name:user.name, email:user.email}});

    }catch(err){
        console.error('Login error:',err.message);
        res.status(500).json({message: 'Server error'});
    }
})

//Protected profile
router.get('/profile',protect , async(req,res)=>{
    try{
        const user = await User.findById(req.user.id).select('-password');
        if(!user)return res.status(404).json({message : 'User not found'});
        res.json(user);
    }catch(err){
        console.error('Profile error:', err.message);
        res.status(500).json({message:'Server error'});
    }
})

export default router;