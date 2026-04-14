const mongoose = require ('mongoose');

const MarksSchema = new mongoose.Schema({
    student_name : {
        type:mongoose.Schema.ObjectId,
        ref:'students'
    },
    username : {
            type:mongoose.Schema.ObjectId,
            ref:'auths'
     },
    s1 : Number,
    s2 : Number,
    s3 : Number
});

module.exports = mongoose.model('marks', MarksSchema);