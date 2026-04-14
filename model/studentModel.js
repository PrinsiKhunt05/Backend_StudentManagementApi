const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema ({
    student_name : String,
    Rno : Number,
    
});

module.exports = mongoose.model('students', StudentSchema);