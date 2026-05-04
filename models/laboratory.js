import mongoose from 'mongoose';
import { getModuleConnection } from '../config/mongoConnections.js';

const laboratorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    departmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "department",
    },
    instituteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Institute",
    },
    organisationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "organisation",
    },
    status: {
      type: String,
      default: "Active"
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true } 
);

const Laboratory = getModuleConnection('laboratory').model(
  'laboratory',
  laboratorySchema,
  'labs' // Nested Collection in the Database
);

export default Laboratory;
