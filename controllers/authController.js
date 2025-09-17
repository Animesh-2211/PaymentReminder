import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

const register =  async(req,res) =>{
    const {email, password} = req.body;

    try{
        const userExists = await User.findOne({email});
        if(userExists) return res.status(400).json({message: 'User already there'});
        const user = await User.create({email,password});
        const token = generateToken(user._id);
    res.status(201).json({ _id: user._id, email: user.email, token });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
    }

    const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && (await user.matchPassword(password))) {
    const token = generateToken(user._id);
    res.json({ _id: user._id, email: user.email, token });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

const logout = (req, res) => {
  res.json({ message: 'Logged out successfully' });
};

export { login, logout, register };


