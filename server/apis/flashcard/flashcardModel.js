const mongoose = require("mongoose")
 const flashcardSchema = new mongoose.Schema({
  autoId:{type:String,default:0},
  title:{type:String,default:""},
  addedById:{type:mongoose.Schema.Types.ObjectId,ref:"users"},
  subject_id:{type:mongoose.Schema.Types.ObjectId,ref:"Subject"},
  isPublic:{type:Boolean,default:"true"},
  status:{type:Boolean,default:"true"},
  created_at:{type:Date,default:Date.now()}
  
 })
 module.exports = mongoose.model("Flashcard", flashcardSchema)