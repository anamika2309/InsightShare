const mongoose = require("mongoose")
const userSchema = new mongoose.Schema({
    autoId:{type:Number,default:0},
    username:{type:String,default:""},
    email:{type:String,default:""},
    password:{type:String,default:""},
    userType:{type:Number,default:""}, //1 for admin 2 for student
    status: { type: String, default: "active" },
    create_at:{type:Date,default:Date.now()}
})
 
  module.exports = mongoose.model("users",userSchema)