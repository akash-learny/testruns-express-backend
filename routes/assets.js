import express from "express";
import Asset from "../models/assets.js";

const router = express.Router();

// GET all assets
router.get("/", async (req, res) => {
  try {
    const assets = await Asset.find();
    res.json(assets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create new asset
router.post("/", async (req, res) => {
  try {
    const { name, purchaseOn, expiryDate, status, availability } = req.body;

    if (!name || !purchaseOn || !expiryDate || !status || !availability) {
      return res.status(400).json({
        error:
          "All fields are required: name, purchaseOn, expiryDate, status, availability",
      });
    }

    if (purchaseOn >= expiryDate) {
      return res.status(400).json({ error: "ExpiredDate must be future date compare to present date" });
    }

    const newAsset = new Asset({
      name,
      purchaseOn: new Date(purchaseOn),
      expiryDate: new Date(expiryDate),
      status,
      availability,
    });

    await newAsset.save();

    res.status(201).json(newAsset);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET asset by ID
router.get("/:id", async (req, res) => {
    try {
        const asset = await Asset.findById(req.params.id);
        if (!asset) {
            return res.status(404).json({ error: 'Asset not found' });
        }
        res.json(asset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE asset by ID
router.delete("/:id", async (req, res) => {
    try {
        const asset = await Asset.findByIdAndDelete(req.params.id);
        if (!asset) {
            return res.status(404).json({ error: 'Asset not found' });
        }
        res.json({ message: 'Asset deleted successfully' });
    } catch (err) { 
        res.status(500).json({ error: err.message });
    }
});

// UPDATE asset by ID
router.put("/:id", async (req, res) => {
    try {
        const updates = req.body;
        const asset = await Asset.findByIdAndUpdate(req .params.id, updates, { new: true });
        if (!asset) {
            return res.status(404).json({ error: 'Asset not found' });
        }       
        res.json(asset);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }   
});

export default router;
