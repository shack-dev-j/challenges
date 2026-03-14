import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    bio: { type: String, default: '' },
    location: { type: String, default: '' },
    skillsOffered: [{ type: String, trim: true }],
    skillsWanted: [{ type: String, trim: true }],
    availability: { type: String, default: '' },
    profileImage: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
