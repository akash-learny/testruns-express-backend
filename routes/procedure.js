import express from "express";
import Procedure from "../models/procedure.js";
import Institute from "../models/institute.js";

const router = express.Router();
const formatDate = (date) => date.toLocaleDateString("en-US");

router.get("/", async (req, res) => {
  try {
    const procedures = await Procedure.find();

    const formattedProcedures = procedures.map((p) => ({
      _id: p._id,
      procedure_name: p.name,
      createdOn: formatDate(p.createdOn),
      organisationName: p.organisationName,
      department: p.department,
      lab: p.lab,
    }));

    res.json(formattedProcedures);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const p = await Procedure.findById(req.params.id);
    if (!p) return res.status(404).json({ error: "Procedure not found" });

    res.json({
      _id: p._id,
      procedure_name: p.name,
      createdOn: formatDate(p.createdOn),
      organisationName: p.organisationName,
      department: p.department,
      lab: p.lab,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, institute } = req.body;

    if (!name || !institute) {
      return res.status(400).json({ error: "All fields are required: name, institute" });
    }

    // Fetch institute details
    const instituteDoc = await Institute.findById(institute);
    if (!instituteDoc) {
      return res.status(404).json({ error: "Institute not found" });
    }

    // Assign snapshot values from Institute
    const newProcedure = new Procedure({
      name,
      institute,
      organisationName: instituteDoc.organisationName, 
      department: instituteDoc.department,
      lab: instituteDoc.laboratory,
    });

    await newProcedure.save();

    res.status(201).json({
      _id: newProcedure._id,
      procedure_name: newProcedure.name,
      createdOn: newProcedure.createdOn.toLocaleDateString("en-US"), // formatted MM-DD-YYYY
      organisationName: newProcedure.organisationName,
      department: newProcedure.department,
      lab: newProcedure.lab,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Only procedure name can be updated" });
    }

    // Update only the name field
    const procedure = await Procedure.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true }
    );

    if (!procedure) {
      return res.status(404).json({ error: "Procedure not found" });
    }

    res.json({
      _id: procedure._id,
      procedure_name: procedure.name,
      createdOn: procedure.createdOn.toLocaleDateString("en-US"),
      organizationName: procedure.organizationName,
      department: procedure.department,
      lab: procedure.lab,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// DELETE procedure
router.delete("/:id", async (req, res) => {
  try {
    const p = await Procedure.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ error: "Procedure not found" });

    res.json({ message: "Procedure deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
