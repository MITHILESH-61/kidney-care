import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    creatinine: Number,
    bp: String,
    sugar: Number,
    stage: String,
    risk: String,
  },
  { timestamps: true }
);

export const Report = mongoose.model("Report", reportSchema);