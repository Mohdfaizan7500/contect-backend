const mongoose = require('mongoose');

const contactschema = mongoose.Schema({
    user_id:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    name: {
        type: String,
        require: [true, 'Please add Contact name'],

    },
    email: {
        type: String,
        require: [true, 'Please add Contact email'],
    },
    phone: {
        type: String,
        require: [true, 'Please add Contact phone'],
    }
},
{
    timestamps: true,
})

module.exports = mongoose.model('Contact', contactschema);
    