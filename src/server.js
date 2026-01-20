const express = require('express');
const errorhandler = require('./middleware/errorHandler');
const connectDB = require('./config /dbConnection');
const dotenv = require('dotenv').config();


connectDB();
const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());
app.get('/', (req, res) => {
    res.status(200).send('Welcome to the Contact Management API');
});
app.use('/api/contacts', require('./routes/contactRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

    
app.use(errorhandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
