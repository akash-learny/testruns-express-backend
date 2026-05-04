import mongoose from "mongoose";
import { getModuleConnection } from "../config/mongoConnections.js";


const organisationSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
		},
        institute: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Institute",
            required: true,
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
	{ timestamps: true },
);

const Organisation = getModuleConnection("organisation").model("organisation", organisationSchema);

export default Organisation;
