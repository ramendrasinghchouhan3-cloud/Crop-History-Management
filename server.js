const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://ramendra:1234@cluster0.pgcn9iy.mongodb.net/cropDB")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log(err));

const cropSchema = new mongoose.Schema({
    farmer: String,
    land: String,
    area: String,
    crop: String,
    season: String,
    fertilizer: String,
    yield: String,
    investment: Number,
    price: Number,
    profit: Number,
    expenses: Array
});

const Crop = mongoose.model("Crop", cropSchema);

// ADD
app.post("/addCrop", async (req, res) => {
    try {
        const newCrop = new Crop(req.body);
        await newCrop.save();
        res.json({ message: "Crop added successfully ✅" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET
app.get("/getCrops", async (req, res) => {
    const crops = await Crop.find();
    res.json(crops);
});

// DELETE
app.delete("/deleteCrop/:id", async (req, res) => {
    await Crop.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted ✅" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000 🚀");
});