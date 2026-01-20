const asyncHandler = require("express-async-handler");
const User = require("../modals/userModal");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// @ desc Postregister new user 
// @ route GET /api/users/register
// @ access public


const register = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        res.status(400);
        throw new Error('Please add all fields');
    }

    const userAvailable = await User.findOne({ email });

    if (userAvailable) {
        res.status(400);
        throw new Error('User already registered');
    }
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    // console.log("Hashed password:", hashedPassword);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
    });


    if (user) {
        res.status(201).json({
            _id: user.id,
            name: user.name,
            email: user.email,
        });
    } else {
        res.status(400);
        throw new Error('User data is not valid');
    }


});


// @ desc Post Login  user 
// @ route GET /api/users/login
// @ access public


const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400);
        throw new Error('Please add email and password');
    }

    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
        const accessToken = jwt.sign({
            user: {
                name: user.name,
                email: user.email,
                id: user.id,
            }
        },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '15m' }
        );
        res.status(201).json({
            accessToken
        });
    } else {
        res.status(400);
        throw new Error('Invalid credentials');
    }

    // check user and password match
});

// @ desc Postr current user  
// @ route GET /api/users/current
// @ access public


const current = asyncHandler(async (req, res) => {
    res.json(req.user);
});
module.exports = { register, login, current };