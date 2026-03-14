import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema(
  {
    fromUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    toUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    swapId: { type: mongoose.Schema.Types.ObjectId, ref: 'SwapRequest', required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, default: '', trim: true }
  },
  { timestamps: true }
);

export default mongoose.model('Feedback', feedbackSchema);
