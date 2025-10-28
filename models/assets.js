import mongoose from "mongoose";

const assetSchema = new mongoose.Schema(
  {
    name: {
        type: String, 
        required: true 
    },
    purchaseOn: { 
        type: Date, 
        required: true 
    },
    expiryDate: { 
        type: Date, 
        required: true 
    },
    status: { 
        type: String, 
        enum: ["Active", "Inactive"], 
        required: true 
    },
    availability: {
      type: String,
      enum: ["available", "in-use", "not-available"],
      required: true,
    },
  },
  { timestamps: true }
);

const Asset = mongoose.model("Asset", assetSchema);

export default Asset;
