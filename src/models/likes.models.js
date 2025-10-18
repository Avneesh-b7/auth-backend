import mongoose, { Schema } from "mongoose";

const LikeSchema = new Schema(
  {
    video: {
      type: Schema.Types.ObjectId,
      ref: "VideoModel",
    },
    comment: {
      type: Schema.Types.ObjectId,
      ref: "CommentModel",
    },
    tweet: {
      type: Schema.Types.ObjectId,
      ref: "TweetModel",
    },
    likedby: {
      type: Schema.Types.ObjectId,
      ref: "UserModel",
    },
  },
  { timestamps: true }
);

export const LikeModel = mongoose.model("LikeSchema", LikeSchema);
