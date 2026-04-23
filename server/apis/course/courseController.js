const courseModel = require("./courseModel")
const {uploadImg} = require("../../utilitizes/helper")
//add with valiadation
const add = async(req, res) => {
    var errMsgs = []
    if (!req.body.course_name) {
        errMsgs.push("course_name is required!")
    }
    if (!req.file) {
        errMsgs.push("course_logo is required!")
    }
    if (errMsgs.length > 0) {
        res.json({
            status: 422,
            success: false,
            message: errMsgs
        })
    }
    else {
        let courseCount = await courseModel.countDocuments();
        courseModel.findOne({course_name:req.body.course_name})
        .then(async(coursedata)=>{
            if(coursedata ==null){
                        //create a new course object
          let courseObj = new courseModel()
          courseObj.autoId = courseCount+1
          courseObj.course_name = req.body.course_name
      // courseObj.course_logo = req.body.course_logo
        if(req.file){
                    try{
                       let url = await uploadImg(req.file.buffer)
                     courseObj.course_logo = url
                       }
                      catch(err){
                               return res.send({
                                status:500,
                                 success:false,
                                 message:"Error while upload image"
                         })
                     
                     }
                     }
             return courseObj.save()
            }
        })
        
                        .then((coursedata) => {
                             res.send({
                                status: 200,
                                success: true,
                                message: "courses is added",
                                data: coursedata
                            })
                        })
                        .catch((err) => {
                            res.send({
                                status: 500,
                                success: false,
                                message: "Internal server error",
                                errMsgs: err
                            })
                        })
                        
                    } 
                
                
            }





//getall
const getall = (req,res)=>{
    courseModel.find()
    .then((coursedata)=>{
        res.send({
            status:200,
            success:true,
            message:"Data loaded",
            data: coursedata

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
 //getsingle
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
        courseModel.findOne({_id:req.body._id})
        .then((coursedata)=>{
            if(coursedata == null){
           res.send({
            status:404,
            success:false,
            message:"Data is found!",
            data:coursedata
           }) 
            }
            else{
                res.send({
                    status:200,
                    success:true,
                    message:"Single data loaded",
                    data:coursedata
                })
            }
        })
        .catch((err)=>{
            res.send({
                status:500,
                success:false,
                message:"   Internal server error",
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
     courseModel.find().limit(limit).skip(skip),
     courseModel.countDocuments()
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
        courseModel.deleteOne({_id:req.body._id})
        .then((coursedata)=>{
            res.json({
                status:200,
                success:true,
                message:"Data deleted!",
                data:coursedata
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

 const update =(req,res)=>{
    var errMsgs=[]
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
        courseModel.findOne({_id:req.body._id})
        .then(async(coursedata)=>{
            if(coursedata==null){
                res.send({
                    status:404,
                    success:false,
                    message:"Data not found!"
                })
            }
            else{
                if(req.body.course_name){
                    coursedata.course_name = req.body.course_name
                }
                if(req.file){
                    try{
                       let url = await uploadImg(req.file.buffer)
                     coursedata.course_logo = url
                       }
                      catch(err){
                               return res.send({
                                status:500,
                                 success:false,
                                 message:"Error while upload image"
                         })

                     }
                     }
                coursedata.save()
                .then((updatedata)=>{
                    res.send({
                        status:200,
                        success:true,
                        message:"Data updated Suceess",
                        data:updatedata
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
           courseModel.findOne({_id:req.body._id})
           .then((coursedata)=>{
               if(coursedata == null){
                   res.send({
                       status:404,
                       success:false,
                       message:"data not found"
                   })
               }
               else{
                   //update status
                   coursedata.status = req.body.status
                   coursedata.save()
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
   

module.exports={add,getall,getsingle,getpagination,deleteone,update,statusUpdate}

