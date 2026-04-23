const userModel = require("./userModel")

const bcrypt = require("bcrypt")
const jwt =require("jsonwebtoken")
const secretkey = "@123#"
const login = (req,res)=>{
    var errMsg =[]
    if(!req.body.email){
        errMsg.push("email is required!")
    }
    if(!req.body.password){
        errMsg.push("password is require!")
    }
    if(errMsg.length>0){
        res.json({
            status:422,
            success:false,
            message:errMsg
        })
    }
    else{
        userModel.findOne({email:req.body.email})  //email check
        .then((userdata)=>{
            if(userdata == null){
                res.json({
                    status:422,
                    success:false,
                    message:"User is not found!",
                })
            }
            else{
                bcrypt.compare(req.body.password,userdata.password,function(err,ismatch){  //login
                   if(!ismatch){
                    res.send({
                        status:422,
                        success:false,
                        message:"Password is worng!"
                    })
                   }
                   else{
                    let payload= {
                        _id:userdata._id,
                        username:userdata.baseModelName,
                        email:userdata.email,
                        userType:userdata.userType
                    }
                    let token = jwt.sign(payload,secretkey)
                    res.send({
                        status:200,
                        success:true,
                        message:"Login successfully",
                        data:userdata,
                        token:token
                    })
                   }
                })
            }
            
        })
        .catch((err)=>{
            res.json({
                status:500,
                success:false,
                message:"internal server error",
                errMsg: err
            })
        })
    }
} 
const changepassword =(req,res)=>{
    var errMsg =[]
    if(!req.body.user_id){
        errMsg.push("user_id is required!")
    }
    if(!req.body.oldpassword){
        errMsg.push("oldpassword is required!")
    }
    if(!req.body.newpassword){
        errMsg.push("newpassword is required!")
    }
    if(!req.body.confirmpassword){
        errMsg.push("confirmpassword is required!")
    }
    if(errMsg.length>0){
        res.json({
            status:422,
            success:false,
            message:errMsg
        })
    }
    else{
        if(req.body.newpassword == req.body.confirmpassword){
            userModel.findOne({_id:req.body.user_id})
            .then((userdata)=>{
                if(userdata == null){
                    res.json({
                        status:404,
                        success:false,
                        message:"user not found!"

                    })
                }
                else{
                    //updation
                    bcrypt.compare(req.body.oldpassword,userdata.password,function(err,ismatch){
                        if(!ismatch){
                            res.json({
                                status:422,
                                success:false,
                                message:"old password is wrong",
                            })
                        }
                        else{  //updation of password
                            userdata.password = bcrypt.hashSync(req.body.newpassword,10)
                            userdata.save()
                            .then((updatedata)=>{
                                res.json({
                                    status:200,
                                    success:true,
                                    message:"Password updated!",
                                    data:updatedata
                                })
                            })
                            .catch((err)=>{
                                res.json({
                                    status:500,
                                    success:false,
                                    message:"Internal server error"
                                })
                            })
                        }
                    })
                }
            })
        }
    }
}
 module.exports = {login,changepassword}