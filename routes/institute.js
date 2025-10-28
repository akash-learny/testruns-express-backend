import express from "express";
import Institute from "../models/institute.js";

const router = express.Router();

router.get("/",async (req, res) => {
    try {
        const institutes = await Institute.find();
        res.json(institutes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post("/", async(req, res) => {
    try {
        const { institutename, organisationName, department, laboratory } = req.body;
        if (!institutename || !organisationName || !department || !laboratory) {
            return res.status(400).json({
                error: "All fields are required: name, organisationName, department, laboratory"
            });
        }
        const newInstitute = new Institute({
            institutename,
            organisationName,
            department,
            laboratory
        });
        await newInstitute.save();
        res.status(201).json(newInstitute);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const institute = await Institute.findById(req.params.id);  
        if (!institute) {
            return res.status(404).json({ error: 'Institute not found' });
        }
        res.json(institute);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }   
});

router.delete("/:id", async (req, res) => {
    try {
        const institute = await Institute.findByIdAndDelete(req.params.id);
        if (!institute) {
            return res.status(404).json({ error: 'Institute not found' });
        }
        res.json({ message: 'Institute deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put("/:id", async (req, res) => {
  try {
    const updates = req.body;
    const institute = await Institute.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true } 
    );

    if (!institute) {
      return res.status(404).json({ error: "Institute not found" });
    }

    res.json(institute);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


export default router;
