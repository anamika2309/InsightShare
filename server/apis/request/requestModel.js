const mongoose = require("mongoose")
 const requestSchema = new mongoose.Schema({
  autoId:{type:String,default:0},
  addedById:{type:mongoose.Schema.Types.ObjectId,ref:"users"},
  book:{type:String,default:""},
  userId:{type:mongoose.Schema.Types.ObjectId,ref:"users"},
  status: { type: String, enum: ["pending", "active", "inactive"], default: "pending" },
  created_at:{type:Date,default:Date.now()}
  
 })
 module.exports = mongoose.model("Request", requestSchema)