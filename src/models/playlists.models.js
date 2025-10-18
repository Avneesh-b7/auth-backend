import mongoose, { Schema } from "mongoose";

const PlaylistSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    videos: [
      {
        type: Schema.Types.ObjectId,
        ref: "VideoModel",
      },
    ],
    owner: {
      type: Schema.Types.ObjectId,
      ref: "UserModel",
    },
  },
  { timestamps: true }
);

export const PlaylistModel = mongoose.model("PlaylistModel", PlaylistSchema);
