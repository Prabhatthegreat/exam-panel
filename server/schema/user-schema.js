const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name : {type:String, required:true},
    mobile : {type:Number, required:true},
    image : {type:String, required:true},
    status : {type:Number, default:0},
});

const User = mongoose.model('user', userSchema);

module.exports = User;