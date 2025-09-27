import mongoose, { Schema } from "mongoose";

const mainsSchema = new Schema(
  {
    year: {
      type: Number,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    question: {
      type: String,
      required: true,
    },
    answer: {
      type: String,
      required: true,
    },
    paidType: {
      type: Boolean,
      required: true,
      default: true, // byDefault → default
    },
  },
  { timestamps: true } // schema options
);

const Mains = mongoose.model("Mains", mainsSchema);
export default Mains;
