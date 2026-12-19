import mongoose from "mongoose";
import { createModel } from "../../../shared/schemas/common.schema.js";

const likeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User reference is required"],
      index: true
    },
    contentId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "Content reference is required"],
      index: true
    },
    contentType: {
      type: String,
      enum: ["journal", "book", "note"],
      default: "journal",
      index: true
    }
  },
  {
    timestamps: true
  }
);

likeSchema.index({ userId: 1, contentId: 1, contentType: 1 }, { unique: true });
likeSchema.index({ contentId: 1, contentType: 1 });

export const Like = createModel("Like", likeSchema);
export default Like;