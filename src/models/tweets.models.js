import mongoose, { Schema } from "mongoose";

const TweetSchema = new Schema(
  {
    content: {
      type: String,
      required: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "UserModel",
    },
  },
  { timestamps: true }
);

export const TweetModel = mongoose.model("TweetModel", TweetSchema);
