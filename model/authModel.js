const mongoose = require('mongoose');

const AuthSchema = new mongoose.Schema({
    username : String,
    email : String,
    password : String,
    image :String
});
module.exports = mongoose.model('auths', AuthSchema);