const mongoose = require("mongoose")
 const playlistSchema = new mongoose.Schema({
  autoId:{type:String,default:0},
  playlistTitle:{type:String,default:""},
  videoLinks: [{ type: String, default: "" }],
  addedById:{type:mongoose.Schema.Types.ObjectId,ref:"users"},
  subject_id:{type:mongoose.Schema.Types.ObjectId,ref:"Subject"},
  isPublic:{type:Boolean,default:"false"},
  status:{type:Boolean,default:"true"},
  created_at:{type:Date,default:Date.now()}
  
 })
 module.exports = mongoose.model("Playlist", playlistSchema)