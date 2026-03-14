import Users from '../models/User.js';
import { hash, compare } from 'bcrypt';
import pkg from 'jsonwebtoken';
const { sign } = pkg;

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'name, email and password required' });
    }

    const existing = await Users.findOne({ email });
    if (existing) return res.status(409).json({ message: 'Email already registered' });

    const hashed = await hash(password, 10);
    const user = await Users.create({ name, email, password: hashed });

    return res.status(201).json({ user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'email and password required' });

    const user = await Users.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const payload = { id: user._id };
    const token = sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });

    return res.json({ token });
  } catch (err) {
    next(err);
  }
};

export default { register, login };
