import mongoose from "mongoose";
const ComplaintSchema = new mongoose.Schema({
  name: String,
  address: String,
  complaint: String,
  image: String,
  status: { type: String, default: "Pending" }
}, { timestamps: true });
export default mongoose.models.Complaint || mongoose.model("Complaint", ComplaintSchema);
