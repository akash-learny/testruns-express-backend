import mongoose from "mongoose";

const procedureSchema = new mongoose.Schema(
  {
    name: { 
        type: String, 
        required: true 
    },
    createdOn: { 
        type: Date, 
        default: Date.now 
    },
    institute: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Institute",
      required: true,
    },

    organisationName: { 
        type: String, 
        required: true 
    },
    department: { 
        type: String, 
        required: true 
    },
    lab: { 
        type: String, 
        required: true 
    },
  },
  { timestamps: true }
);

const Procedure = mongoose.model("Procedure", procedureSchema);

export default Procedure;
