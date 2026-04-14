const AUTHS = require("../model/authModel");
const bcrypt = require("bcrypt");

exports.get = async (req,res) => {
    try{
        const data = await AUTHS.find();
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

exports.createdata = async (req,res) => {

    let data = req.body;
    data.image = req.file.filename;
    data.password = await bcrypt.hash(data.password, 10);
      console.log(data.password);
    try {
        const createauth = await AUTHS.create(data);
         res.status(201).json({
            status:"success",
            message:"data created success fully",
            data : createauth,
         });
    }
    catch(error){
         res.status(404).json({
            status :"fail",
            message :error.message,
        });
    }
};


