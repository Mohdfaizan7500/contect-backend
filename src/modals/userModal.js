const mongoose = require('mongoose');

const userschema = mongoose.Schema({
    name: {
        type: String,
        require: [true, 'Please add a name'],

    },
    email: {
        type: String,
        require: [true, 'Please add an email'],
        unique: [   true, 'Email already exists'],
    },
    password: {
        type: String,
        require: [true, 'Please add a password'],
    }
},
{
    timestamps: true,
})

module.exports = mongoose.model('User', userschema);