const express = require('express');
const { register, login, current } = require('../controllers/userController');
const { verifyToken } = require('../middleware/tokenHandler');
const router = express.Router();


router.post('/register', register);

router.post('/login', login);

router.get('/current',verifyToken, current);


module.exports = router;