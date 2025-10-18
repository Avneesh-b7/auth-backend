import mongoose, { Schema } from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

const CommentSchema = new Schema(
  {
    content: {
      type: String,
      required: true,
    },
    video: {
      type: Schema.Types.ObjectId,
      ref: "VideoModel",
    },
    owner: {
      type: Schema.Types.ObjectId, //The value stored in owner will be an ObjectId — i.e., a reference to another document.”
      ref: "UserModel",
    },
  },
  {
    timestamps: true,
  }
);

CommentSchema.plugin(mongooseAggregatePaginate);

export const CommentModel = mongoose.model("Comment", CommentSchema);
