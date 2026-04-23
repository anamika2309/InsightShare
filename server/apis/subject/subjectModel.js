const mongoose = require("mongoose")
const subjectSchema = new mongoose.Schema({
     autoId:{type:Number,default:0},
    subject_name:{type:String, unique:true,default:""},
    subject_logo:{type:String,required:"true"},
    courseId:{type:mongoose.Schema.Types.ObjectId,ref:"Course"},
    status:{type:Boolean,default:"true"},
    created_at:{type:Date,default:Date.now}
})
module.exports = new mongoose.model("Subject",subjectSchema)