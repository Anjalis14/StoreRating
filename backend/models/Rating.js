import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema(
  {
    store: { type: mongoose.Schema.Types.ObjectId, ref: "Store", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    stars: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, default: "" }
  },
  { timestamps: true }
);

ratingSchema.index({ store: 1, user: 1 }, { unique: true });

export default mongoose.model("Rating", ratingSchema);
