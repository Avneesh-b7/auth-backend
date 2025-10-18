import mongoose, { Schema } from "mongoose";

const SubscriptionSchema = new Schema(
  {
    subscriber: {
      type: Schema.Types.ObjectId, // subscriber
      ref: "UserModel",
    },
    channel: {
      type: Schema.Types.ObjectId, //  subscribed peron (we are taking this also as a user)
      ref: "UserModel",
    },
  },
  { timestamps: true }
);

export const SubscriptionModel = mongoose.model(
  "SubscriptionModel",
  SubscriptionSchema
);
