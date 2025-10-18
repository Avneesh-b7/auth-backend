import mongoose, { Schema } from "mongoose";

const VideoSchema = new mongoose.Schema({
  videofile: {
    type: String,
    required: true,
  },
  thumbnail: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  views: {
    type: Number,
    default: 0,
  },
  duration: {
    type: Number,
    required: true,
  },
  ispublished: {
    type: Boolean,
    default: true,
  },
  owner: {
    type: Schema.Types.ObjectId,
    ref: "UserModel",
  },
});

const VideoModel = mongoose.model("VideoModel", VideoSchema);

export { VideoModel };
