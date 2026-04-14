 const STUDENTS = require("../model/studentModel")

 exports.get = async (req,res) => {
    try{
        const data = await STUDENTS.find();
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
 };

 exports.screatedata = async (req,res) => {
    const data = req.body;
    try{
        const creatstudent = await STUDENTS.create(data);
            res.status(201).json({
                status:"success",
                message:"data created success fully",
                data : creatstudent,
        }); 
    }
    catch (error) {
        res.status(404).json({
            status :"fail",
            message :error.message,
        });
    }
 };

 exports.sdelete = async(req,res) => {
    try {
        const deleteid = req.params.id;
        const deleteuser = await STUDENTS.findByIdAndDelete(deleteid);
        console.log(deleteuser);
        res.status(200).json({
            status:"success",
            message:"data deleted success fully",
            data:deleteuser,
        });
        
        
    } catch (error) {
            res.status(404).json({
                status :"fail",
                message :error.message,
            });
        
    }    
 };

exports.seditdata = async (req, res) => {
  try {
    const editid = req.params.id;

    const editUser = await STUDENTS.findByIdAndUpdate(
      editid,
      req.body,
      { new: true }
    );

    res.status(200).json({
      status: "success",
      message: "data Updated successfully",
      data: editUser,
    });

  } catch (error) {
    res.status(404).json({
      status: "fail",
      message: error.message,
    });
  }
};