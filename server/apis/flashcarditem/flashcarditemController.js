
const flashcarditemModel = require("./flashitemModel")


const add = async (req, res) => {
  const errMsgs = [];

  if (!req.body.question) errMsgs.push("Question is required!");
  if (!req.body.answer) errMsgs.push("Answer is required!");
  if (!req.body.flashCardId) errMsgs.push("flashCardId is required!");

  if (errMsgs.length > 0) {
    return res.status(422).json({
      success: false,
      message: errMsgs,
    });
  }

  try {
    const flashCount = await flashcarditemModel.countDocuments();

    const flashObj = new flashcarditemModel({
      autoId: flashCount + 1,
      question: req.body.question,
      answer: req.body.answer,
      flashCardId: req.body.flashCardId,
    });

    const flashdata = await flashObj.save();

    return res.status(200).json({
      success: true,
      message: "FlashCard Item is added",
      data: flashdata,
    });

  } catch (err) {
    console.error("Add FlashCardItem error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      errMsgs: err.message || err,
    });
  }
};

const getall = (req,res)=>{
      flashcarditemModel.find(req.body)
      
      .then((flashdata)=>{
          res.send({
              status:200,
              success:true,
              message:"data loaded",
              data:flashdata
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
            flashcarditemModel.findOne({_id:req.body._id})
        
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

  const { pageno, limit } = req.body;

  if (!pageno) errMsgs.push("pageno is required!");
  if (!limit) errMsgs.push("limit is required!");

  if (errMsgs.length > 0) {
    return res.status(422).json({
      success: false,
      message: errMsgs,
    });
  }

  try {
    const page = parseInt(pageno);
    const lim = parseInt(limit);
    const skip = (page - 1) * lim;

    const [data, total] = await Promise.all([
      flashcarditemModel.find()
        .populate("flashCardId") // Optional: to fetch flashCard details
        .skip(skip)
        .limit(lim)
        .sort({ createdAt: -1 }),

      flashcarditemModel.countDocuments()
    ]);

    return res.status(200).json({
      success: true,
      message: "FlashCard items loaded",
      data,
      total,
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      errmsg: err.message || err,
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
                   flashcarditemModel.deleteone({_id:req.body._id})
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
    const flashdata = await flashcarditemModel.findOne({ _id: req.body._id });

    if (!flashdata) {
      return res.send({
        status: 404,
        success: false,
        message: "Data not found!",
      });
    }

    // Field validations
    if (!req.body.question) errMsgs.push("question is required!");
    if (!req.body.answer) errMsgs.push("answer is required!");
    if (!req.body.flashCardId) errMsgs.push("flashCardId is required!");

    if (errMsgs.length > 0) {
      return res.send({
        status: 422,
        success: false,
        message: errMsgs,
      });
    }

    // ✅ Assign updated values
    flashdata.question = req.body.question;
    flashdata.answer = req.body.answer;
    flashdata.flashCardId = req.body.flashCardId;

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
                      flashcarditemModel.findOne({_id:req.body._id})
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
module.exports = {add,getall,getsingle,getpagination,deleteone,update,statusUpdate}