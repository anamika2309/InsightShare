const mongoose = require("mongoose")
 const studentSchema = new mongoose.Schema({
    autoId:{type:Number,default:0},
    student_name:{type:String,default:""},
     contact:{type:String,required:"true"},
     profileimage:{type:String,required:"true"},
     user_id:{type:mongoose.Schema.Types.ObjectId,ref:"users"},
     status: { type: String, default: "active" },
     create_at:{type:Date,default:Date.now()}
 })
 module.exports = new mongoose.model("Student",studentSchema)
