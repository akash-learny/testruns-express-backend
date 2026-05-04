import mongoose from "mongoose";
import { getModuleConnection } from "../config/mongoConnections.js";

const scriptSchema=new mongoose.Schema({
	script: {
		type: String,
	},
	type: {
		type: String,
	},
	createdby: {
		type: String,
	},
	name: {
		type: String,
	},
});

const script = getModuleConnection("script").model("scripts",scriptSchema);

export default script;