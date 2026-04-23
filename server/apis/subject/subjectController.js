
const subjectModel = require("./subjectModel")
const {uploadImg} = require("../../utilitizes/helper")
//add with validation
const add = async(req,res) => {
    var errMsgs = [];

    if (!req.body.subject_name) {
        errMsgs.push("subject_name is required!");
    }

    if (!req.file) {
        errMsgs.push("subject_logo is required");
    }
     if (!req.body.courseId) {
        errMsgs.push("courseId is required!");
    }
    if (errMsgs.length > 0) {
        res.json({
            status: 422,
            success: false,
            message: errMsgs
        });
    } else {
        let subjectCount = await subjectModel.countDocuments();
        subjectModel.findOne({ subject_name: req.body.subject_name })
        .then(async (subdata) => {
            if (subdata == null) {
                // create new subject
                let subjectObj = new subjectModel();
                subjectObj.autoId = subjectCount+1
                subjectObj.subject_name = req.body.subject_name;
                 subjectObj.courseId = req.body.courseId;
                if (req.file) {
                    try {
                        let url = await uploadImg(req.file.buffer);
                        subjectObj.subject_logo = url;
                    } catch (err) {
                        res.send({
                            status: 500,
                            success: false,
                            message: "Error while uploading image"
                        });
                        return; // still need this to stop further execution
                    }
                }

                subjectObj.save()
                .then((savedData) => {
                    res.send({
                        status: 200,
                        success: true,
                        message: "Subject is added",
                        data: savedData
                    });
                })
                .catch((err) => {
                    res.send({
                        status: 500,
                        success: false,
                        message: "Error saving subject",
                        errMsgs: err
                    });
                });

            } else {
                // subject already exists
                res.send({
                    status: 409,
                    success: false,
                    message: "Subject already exists"
                });
            }
        })
        .catch((err) => {
            res.send({
                status: 500,
                success: false,
                message: "Internal server error",
                errMsgs: err
            });
        });
    }
}

//getall
const getall = (req, res) => {
    subjectModel.find(req.body)
        .populate("courseId")
        .then((subdata) => {
            res.send({
                status: 200,
                success: true,
                message: "data loaded",
                data: subdata
            });
        })
        .catch((err) => {
            res.send({
                status: 500,
                success: false,
                message: "Internal server error",
                errMsgs: err
            });
        });
};

const getsingle = (req,res)=>{
    
    var errMsgs=[]
    if(!req.body._id){
        errMsgs.push("_id is required!")
    }
    if(errMsgs.length>0){
        res.json({
            status:422,
            success:false,
            message:errMsgs
        })

    }
    
    else{
        subjectModel.findOne({_id:req.body._id})
        .populate("courseId")
        .then((subdata)=>{
            if(subdata == null){
           res.send({
            status:404,
            success:false,
            message:"Data not found!",
            data:subdata
           }) 
            }
            else{
                res.send({
                    status:200,
                    success:true,
                    message:"Single data loaded",
                    data:subdata
                })
            }
        })
        .catch((err)=>{
            res.send({
                status:500,
                success:false,
                message:"internal server error",
                errMsgs:err
            })
        })
    }
 }
const getpagination = async (req, res) => {
  const errMsgs = [];

  if (!req.body.pageno) errMsgs.push("pageno is required!");
  if (!req.body.limit) errMsgs.push("limit is required!");

  if (errMsgs.length > 0) {
    return res.status(422).json({
      success: false,
      message: errMsgs,
    });
  }

  try {
    const pageno = parseInt(req.body.pageno);
    const limit = parseInt(req.body.limit);
    const skip = (pageno - 1) * limit;

    const [data, total] = await Promise.all([
  subjectModel.find().populate("courseId").limit(limit).skip(skip),
  subjectModel.countDocuments()
]);


    return res.status(200).json({
      success: true,
      message: "Data loaded",
      data,
      total, 
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      errmsg: err,
    });
  }
};

 const deleteone =(req,res)=>{
     var errMsgs =[]
     if(!req.body._id){
         errMsgs.push("_id is require!")
     }
     if(errMsgs.length>0){
         res.json({
             status:422,
             success:false,
             message:errMsgs
         })
     }
     else{
         //delete
         subjectModel.deleteOne({_id:req.body._id})
         .then((subdata)=>{
             res.json({
                 status:200,
                 success:true,
                 message:"Data deleted!",
                 data:subdata
             })
         })
         .catch((err)=>{
             res.send({
                 status:500,
                 success:false,
                 message:"Internal server error",
                 errmsgs:err
             })
         })
     }
  }
 const update = async (req, res) => {
  try {
    const { _id, subject_name, courseId } = req.body;

    const errMsgs = [];
    if (!_id) errMsgs.push("_id is required!");
    if (subject_name && typeof subject_name !== "string") errMsgs.push("Subject name must be a string.");
    if (courseId && typeof courseId !== "string") errMsgs.push("Course ID must be a string.");

    if (errMsgs.length > 0) {
      return res.status(422).json({
        success: false,
        message: errMsgs,
      });
    }

    const subdata = await subjectModel.findById(_id);
    if (!subdata) {
      return res.status(404).json({
        success: false,
        message: "Subject not found",
      });
    }

    if (subject_name) subdata.subject_name = subject_name;
    if (courseId) subdata.courseId = courseId; // ✅ Ensure this is handled

    if (req.file) {
      try {
        const url = await uploadImg(req.file.buffer);
        subdata.subject_logo = url;
      } catch (err) {
        return res.status(500).json({
          success: false,
          message: "Image upload failed",
          errmsg: err,
        });
      }
    }

    const updatedData = await subdata.save();

    return res.status(200).json({
      success: true,
      message: "Subject updated successfully",
      data: updatedData,
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      errmsg: err,
    });
  }
};

    
  const statusUpdate =(req,res)=>{
       var errMsgs =[]
       if(!req.body._id){
           errMsgs.push("_id is require!")
       }
       if(req.body.status==null || req.body.status==undefined){
           errMsgs.push("Status is required!")
       }
       if(errMsgs.length>0){
           res.json({
               status:422,
               success:false,
               message:errMsgs
           })
       }
       else{
           subjectModel.findOne({_id:req.body._id})
           .then((subjectdata)=>{
               if(subjectdata == null){
                   res.send({
                       status:404,
                       success:false,
                       message:"data not found"
                   })
               }
               else{
                   //update status
                   subjectdata.status = req.body.status
                   subjectdata.save()
                   .then((updateddata)=>{
                       res.send({
                           status:200,
                           success:true,
                           message:"Status updated successfully!",
                           data:updateddata 
                       })
                   })
                   .catch((err)=>{
                       res.send({
                           status:500,
                           success:false,
                           message:"Internal server error",
                           errmsg:err
                       })
                   })
               }
           })
           .catch((err)=>{
               res.send({
                   status:500,
                   success:false,
                   message:"Internal server error",
                   errmsg:err
               })
           })
       }
    } 
module.exports = {add,getall,getsingle,getpagination,deleteone,update,statusUpdate}
