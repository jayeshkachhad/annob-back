import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
  {
    shopId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    shopDomain: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    shopName: {
      type: String,
      required: true,
    },

    accessToken: {
      type: String,
      required: true,
    },

    scopes: {
      type: [String],
      default: [],
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Session", sessionSchema);