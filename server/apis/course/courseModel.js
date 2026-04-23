const mongoose = require("mongoose")

const courseSchema = new mongoose.Schema({
    autoId:{type:Number,default:0},
    course_name:{type:String,default:""},
    course_logo:{type:String,default:""},
    status:{type:Boolean,default:"true"},
    created_at:{type:Date,default:Date.now}


})
module.exports = new mongoose.model("Course",courseSchema)