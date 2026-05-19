import mongoose from 'mongoose';

const ComplaintSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  location: { type: String, required: true },
  status: {
    type: String,
    default: "Pending"
  },
  aiAnalysis: {
    priority: { type: String },
    department: { type: String },
    summary: { type: String },
    autoResponse: { type: String }
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Complaint = mongoose.model('Complaint', ComplaintSchema);
export default Complaint;
