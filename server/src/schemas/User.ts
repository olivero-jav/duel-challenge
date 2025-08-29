import mongoose, { Schema } from 'mongoose';

const UserSchema = new Schema({
  user_id: { type: String, required: true, unique: true },
  name: String,
  email: String,
  instagram_handle: String,
  tiktok_handle: String,
  joined_at: Date,
  advocacy_programs: [
    {
      program_id: String,
      brand: String,
      tasks_completed: [
        {
          task_id: String,
          platform: String,
          post_url: String,
          likes: Number,
          comments: Number,
          shares: Number,
          reach: Number
        }
      ],
      total_sales_attributed: Number
    }
  ]
}, {
  timestamps: true
});

const User = mongoose.model('User', UserSchema);
export default User;
