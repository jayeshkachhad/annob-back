import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema(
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
      index: true,
    },

    shopName: {
      type: String,
      required: true,
    },

    announcementText: {
      type: String,
      default: "",
    },

    backgroundColor: {
      type: String,
      default: "#FF0000FF",
    },

    textColor: {
      type: String,
      default: "#FFFFFFFF",
    },

    enabled: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Announcement", announcementSchema);