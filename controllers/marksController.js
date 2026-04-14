const MARKS = require ("../model/marksModel");

exports.get = async (req,res) => {
   try{
  
    // let data = await MARKS.find().populate('student_name');
    let data = await MARKS.aggregate([
        {
            $lookup: {
                from: "students", // The collection to join with
                localField: "student_name",  // Field from the input documents
                foreignField: "_id", // Field from the foreign documents
                as: "StudentInfo"     // Name for the new array field
            }
        },
        {
            $unwind : '$StudentInfo'
        },
        {
            $addFields : {
                Sum :{
                    $sum : ['$s1','$s2','$s3']
                }
            }
        },
          {
            $lookup: {
                from: "auths", // The collection to join with
                localField: "username",  // Field from the input documents
                foreignField: "_id", // Field from the foreign documents
                as: "UserInfo"     // Name for the new array field
            }
        },
         {
            $unwind : '$UserInfo'
        }

    ])
            res.status(200).json({
                status:"success",
                message:"data found success",
                data: data,
            });
     }
           catch(error){
            res.status(404).json({
                status :"fail",
                message :error.message,
            });
        }
}

exports.mcreatedata = async (req,res) => {
 const data = req.body;
    try{
        const creatmarks = await MARKS.create(data);
            res.status(201).json({
                status:"success",
                message:"data created success fully",
                data : creatmarks,
        });
    }
    catch (error) {
        res.status(404).json({
            status :"fail",
            message :error.message,
        });
    }
};

