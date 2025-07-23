const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (user) => {
    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );
};

exports.signup = async (req, res, next) => {
    try {
        const user = new User(req.body);
        await user.save();
        const token = generateToken(user);
        res.status(201).json({ user: { id: user._id, email: user.email, role: user.role }, token });
    } catch (err) {
        next(err);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        const token = generateToken(user);
        res.json({ user: { id: user._id, email: user.email, role: user.role }, token });
    } catch (err) {
        next(err);
    }
};