import mongoose from "mongoose";
import { getModuleConnection } from "../config/mongoConnections.js";

const reportSchema= new mongoose.Schema({
	reportName: {
		type: String,
	},
    analyticsId: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "analytics",
      required: true,
    },
	content: {
		type: String,
	},
	createdOn: {
		type: String,
	},
	createdBy: {
		type: String,
	},
});

const reports = getModuleConnection("reports").model(
	"reports",
	reportSchema,
	"report" // Nested Collection in the Database
);

export default reports;
