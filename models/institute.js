import mongoose from "mongoose";
import { getModuleConnection } from "../config/mongoConnections.js";

const instituteSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    isActive: {
        type: Boolean,
        default: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
  },
  { timestamps: true }
);

const Institute = getModuleConnection("institute").model("Institute", instituteSchema);

export default Institute;
