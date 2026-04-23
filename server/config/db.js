
const mongoose = require("mongoose")
const course = require("../apis/course/courseModel.js");
const subject = require("../apis/subject/subjectModel.js")


mongoose.connect("mongodb://localhost:27017/insightshare")

.then(()=>{
    console.log("database connected")
})
.catch((err)=>{
    console.log("error is ",err)
})