const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
    },

    age: {
        type: Number,
        required: true
    },

    email: {
        type: String
    },

    mobile: {
        type: Number,
        required: true
    },

    adress: {
        type: String,
        required: true
    },
    adharNumber: {
        type: String,
        required:true,
        unique: true
    },
    password:{
    type: String,
    required: true
},

    role:{
        type:String,
        enum:['voter','admin'],
        default:'voter'
    },

    isVoted:{
        type:Boolean,
        default:false
    },     
});

const User = mongoose.model('User', UserSchema)

module.exports = User  