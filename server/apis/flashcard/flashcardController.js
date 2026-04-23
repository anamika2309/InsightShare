const flashcardModel = require("./flashcardModel")
const add = async(req,res)=>{
    var errMsgs =[]
    
      if(!req.body.title){
        errMsgs.push("title is required!")
      }
      
      if (typeof req.body.isPublic === "undefined") {
        errMsgs.push("isPublic is required!");
      }
    
    //   if(!req.body.isPublic){
    //     errMsgs.push("isPublic is required!")
    //   } 
      if(errMsgs.length>0){
        res.json({
            status:422,
            success:false,
            message:errMsgs
        })
    }
    
    else{
        const isPublicVal =
    req.body.isPublic === "true" || req.body.isPublic === "on" || req.body.isPublic === true;
      const flashCount = await flashcardModel.countDocuments();
        let flashObj = new flashcardModel()
        flashObj.autoId = flashCount+1
        flashObj.title = req.body.title
        flashObj.addedById = req.decoded
        flashObj.subject_id = req.body.subject_id
        flashObj.isPublic = req.body.isPublicVal
       return flashObj.save()
        .then((flashdata)=>{
            res.send({
                status:200,
                success:true,
                message:"flashcard  is added",
                data: flashdata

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
}
  //getall
  const getall = (req, res) => {
  flashcardModel.find()
    .populate("subject_id")
    .populate("addedById")
    .then((flashdata) => {
      res.send({
        status: 200,
        success: true,
        message: "data loaded",
        flashcards: flashdata 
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
          flashcardModel.findOne({_id:req.body._id})
          .populate("subject_id")
        .populate("addedById")
          .then((flashdata)=>{
              if(flashdata == null){
             res.send({
              status:404,
              success:false,
              message:"Data is found!",
              data:flashdata
             }) 
              }
              else{
                  res.send({
                      status:200,
                      success:true,
                      message:"Single data loaded",
                      data:flashdata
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
      flashcardModel.find()
        .populate("addedById")
        .populate("subject_id")
        .limit(limit)
        .skip(skip),
      flashcardModel.countDocuments()
    ]);

    return res.status(200).json({
      success: true,
      message: "Flashcards loaded",
      data,
      total,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      errmsg: err.message,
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
               flashcardModel.deleteone({_id:req.body._id})
               .then((flashdata)=>{
                   res.json({
                       status:200,
                       success:true,
                       message:"Data deleted!",
                       data:flashdata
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
  const errMsgs = [];

  // Initial _id check
  if (!req.body._id) {
    errMsgs.push("_id is required!");
  }

  if (errMsgs.length > 0) {
    return res.json({
      status: 422,
      success: false,
      message: errMsgs,
    });
  }

  try {
    const flashdata = await flashcardModel.findOne({ _id: req.body._id });

    if (!flashdata) {
      return res.send({
        status: 404,
        success: false,
        message: "Data not found!",
      });
    }

    // Further validation
    
    if (!req.body.title) {
      errMsgs.push("title is required!");
    }
    if (!req.body.addedById) {
      errMsgs.push("addedById is required!");
    }
    if (!req.body.subject_id) {
      errMsgs.push("subject_id is required!");
    }
    if (typeof req.body.isPublic === "undefined") {
      errMsgs.push("isPublic is required!");
    }

    if (errMsgs.length > 0) {
      return res.send({
        status: 422,
        success: false,
        message: errMsgs,
      });
    }

    // ✅ Apply updated values
    
    flashdata.title = req.body.title;
    flashdata.addedById = req.body.decoded?._id;
    flashdata.subject_id = req.body.subject_id;
    flashdata.isPublic = req.body.isPublic;

    const updatedata = await flashdata.save();

    return res.send({
      status: 200,
      success: true,
      message: "Data updated successfully",
      data: updatedata,
    });
  } catch (err) {
    return res.send({
      status: 500,
      success: false,
      message: "Internal server error",
      errmsg: err.message,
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
               flashcardModel.findOne({_id:req.body._id})
               .then((flashdata)=>{
                   if(flashdata == null){
                       res.send({
                           status:404,
                           success:false,
                           message:"data not found"
                       })
                   }
                   else{
                       //update status
                       flashdata.status = req.body.status
                       flashdata.save()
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
           
module.exports = {add,getall,getsingle,getpagination,deleteone, update, statusUpdate}