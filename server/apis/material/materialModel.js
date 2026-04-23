const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const materialSchema = new Schema({
  autoId: { type: Number, default: 0 },
  title: { type: String, default: "" },
  subject_id: { type: Schema.Types.ObjectId, ref: "Subject" },
  description: { type: String, default: "" },
  materialType: { type: String, default: "" }, // e.g., notes, books, etc.
  attachment: [{ type: String, required: true }],
  addById: { type: Schema.Types.ObjectId, ref: "users" },
  status: { type: Boolean, default: true },
  create_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Material", materialSchema);
