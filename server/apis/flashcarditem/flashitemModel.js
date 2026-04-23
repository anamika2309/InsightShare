const mongoose = require("mongoose");

const flashCardItemSchema = new mongoose.Schema({
  autoId: { type: String, default: 0 },
  flashCardId: { type: mongoose.Schema.Types.ObjectId, ref: "Flashcard" },
  question: { type: String, default:"" },
  answer: { type: String, default:"" },
  status: { type:Boolean, default: "true" },
  createdAt: { type:Date,default:Date.now() }
});

module.exports = mongoose.model("FlashCardItem", flashCardItemSchema);
