const userModel = require("../user/userModel")
const studentModel = require("./studentModel")
const bcrypt = require("bcrypt")
const {uploadImg} = require("../../utilitizes/helper")

const register = async(req,res)=>{
    var errMsgs = []
    if(!req.body.username){
            errMsgs.push("username is required!!")
    }
    if(!req.body.email){
            errMsgs.push("email is required!!")
    }
    if(!req.body.password){
            errMsgs.push("password is required!!")
    }
    if(!req.body.contact){
        errMsgs.push("contact is required!!")
    }
    if(!req.file){
        errMsgs.push("profileimage is required!!")
    }
    if(errMsgs.length>0){
            res.json({
                status:422,
                success:false,
                message:errMsgs
            })
    
}
else{
     let userCount = await userModel.countDocuments();
    //register logic
        userModel.findOne({email:req.body.email})
        .then((udata)=>{
            
            if(udata == null){
                //register user
                let userObj = new userModel()
                 userObj.autoId = userCount+1
                userObj.username = req.body.username
                userObj.email = req.body.email
                userObj.password = bcrypt.hashSync(req.body.password,10)
                userObj.userType = 2
                userObj.save()
                .then(async(userData)=>{
                    let studentObj = new studentModel()
                    // studentObj.autoId = studentCount+1
                    studentObj.user_id = userData._id
                    studentObj.student_name =req.body.student_name
                    // studentObj.email =req.body.email
                    // studentObj.password = req.body.password
                    studentObj.contact = req.body.contact
                    if(req.file){
                        try{
                                let url = await uploadImg(req.file.buffer)
                                studentObj.profileimage = url
                        }
                        catch(err){
                                    res.send({
                                        status:500,
                                        success:false,
                                        message:"Error while upload image"
                                    })

                        }
                }
                    studentObj.save()
                    .then((studentData)=>{
                        res.send({
                            status:200,
                            success:true,
                            message:"Student Register successfully!",
                            data:studentData
                        })
                    })
                    .catch((err)=>{
                        res.send({
                            status:500,
                            success:false,
                            message:"Internal server error!",
                            errMsg : err
                        })
                })
                })
                .catch((err)=>{
                    res.send({
                        status:500,
                        success:false,
                        message:"Internal server error!!",
                        errMsg : err
                    })
            })


            }
            else{
                res.send({
                    status:422,
                    success:false,
                    message:"email already taken by another user!!",
                })
            }
        })
        .catch((err)=>{
                res.send({
                    status:500,
                    success:false,
                    message:"Internel server error!!",
                    errMsg : err
                })
        })
    }
} 
  //getall users
  const getall = (req,res)=>{
      studentModel.find()
      .populate("user_id")
      .then((studentdata)=>{
          res.send({
              status:200,
              success:true,
              message:"Data loaded",
              data: studentdata
  
          })
      })
      .catch((err)=>{
          res.send({
              status:500,
              success:false,
              message:"Internal server error",
              errMsgs:err
          })
      })
   } 
  const getsingle = (req, res) => {
  const errMsgs = [];

  if (!req.body._id) {
    errMsgs.push("_id is required!!");
  }

  if (errMsgs.length > 0) {
    return res.json({
      status: 422,
      success: false,
      message: errMsgs,
    });
  }

  studentModel.findOne({ user_id: req.body._id })  // ✅ FIXED here
    .populate("user_id")
    .then((studentdata) => {
      if (studentdata == null) {
        return res.send({
          status: 404,
          success: false,
          message: "Data not found!!",
        });
      }

      return res.send({
        status: 200,
        success: true,
        message: "Single data loaded!",
        data: studentdata,
      });
    })
    .catch((err) => {
      return res.send({
        status: 500,
        success: false,
        message: "Internal server error",
        errmsg: err,
      });
    });
};

   const getpagination =(req,res)=>{
           var errMsgs = []
           if(!req.body.pageno){
                   errMsgs.push("page no is required!!")
           }
           if(!req.body.limit){
                   errMsgs.push("limit is required!!")
           }
           if(errMsgs.length>0){
                   res.json({
                       status:422,
                       success:false,
                       message:errMsgs
                   })
           }
           else{
               let pageno = req.body.pageno
               let limit = req.body.limit
               let skip = 0
               if(pageno>1){
                       skip = (pageno-1)*limit
               }
               studentModel.find()
               .populate("user_id")
               .limit(limit)
               .skip(skip)
               .then((studentdata)=>{
                   res.json({
                       status:200,
                       success:true,
                       message:"data loaded",
                       data:studentdata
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
   }
   const deleteone= (req,res)=>{
           var errMsgs = []
           if(!req.body._id){
               errMsgs.push("_id is required!!")
           }
           if(errMsgs.length>0){
                   res.json({
                       status:422,
                       success:false,
                       message:errMsgs
                   })
           }
           else{
               // delete 
               studentModel.deleteOne({_id:req.body._id})
               .then((studentdata)=>{
                       res.json({
                           status:200,
                           success:true,
                           message:"Data deleted!!",
                           data:studentdata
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
   }
 const update = (req, res) => {
    var errMsgs = [];

    if (!req.body._id) {
        errMsgs.push("_id is required!");
    }

    if (req.body.student_name && typeof req.body.student_name !== "string") {
        errMsgs.push("Student name must be a string.");
    }

    if (req.body.contact && typeof req.body.contact !== "string") {
        errMsgs.push("Contact must be a string.");
    }

    if (req.body.user_id && typeof req.body.user_id !== "string") {
        errMsgs.push("User ID must be a string.");
    }

    if (req.body.status && typeof req.body.status !== "string") {
        errMsgs.push("Status must be a string (e.g., 'active' or 'inactive').");
    }

    if (errMsgs.length > 0) {
        res.send({
            status: 422,
            success: false,
            message: errMsgs
        });
    } else {
        studentModel.findOne({ _id: req.body._id })
        
            .then(async (studentData) => {
                if (studentData == null) {
                    res.send({
                        status: 404,
                        success: false,
                        message: "Student not found!"
                    });
                } else {
                    if (req.body.student_name) {
                        studentData.student_name = req.body.student_name;
                    }

                    if (req.body.contact) {
                        studentData.contact = req.body.contact;
                    }

                    if (req.body.user_id) {
                        studentData.user_id = req.body.user_id;
                    }

                    if (req.body.status) {
                        studentData.status = req.body.status;
                    }

                    if (req.file) {
                        try {
                            let url = await uploadImg(req.file.buffer);
                            studentData.profileimage = url;
                        } catch (err) {
                            return res.send({
                                status: 500,
                                success: false,
                                message: "Error while uploading image",
                                errmsg: err
                            });
                        }
                    }

                    studentData.save()
                        .then((updatedData) => {
                            res.send({
                                status: 200,
                                success: true,
                                message: "Student updated successfully",
                                data: updatedData
                            });
                        });
                }
            })
            .catch((err) => {
                res.send({
                    status: 500,
                    success: false,
                    message: "Internal server error",
                    errmsg: err
                });
            });
    }
};

   const statusUpdate =(req,res)=>{
      var errMsgs =[]
      if(!req.body._id){
          errMsgs.push("_id is require!")
      }
      if(!req.body.status==null || req.body.status==undefined){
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
          studentModel.findOne({_id:req.body._id})
          .then((studentdata)=>{
              if(studentdata == null){
                  res.send({
                      status:404,
                      success:false,
                      message:"data not found"
                  })
              }
              else{
                  //update status
                  studentdata.status = req.body.status
                  studentdata.save()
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
  
   
module.exports = {register,getall,getsingle,getpagination,deleteone,statusUpdate,update}


