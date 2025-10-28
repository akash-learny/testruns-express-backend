import mongoose from "mongoose";

const instutionSchema = new mongoose.Schema(
  {
    institutename: {
        type: String, 
        required: true 
    },
    organisationName: { 
        type: String, 
        required: true      
    },
    department: { 
        type: String, 
        required: true  
    },
    laboratory: { 
        type: String, 
        required: true      
    },

  },
  { timestamps: true }
);

const Institute = mongoose.model("Institute", instutionSchema);

export default Institute;
