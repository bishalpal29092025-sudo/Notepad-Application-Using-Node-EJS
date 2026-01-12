import express from "express";

import model from "../models/Note.js";

const router = express.Router();


router.get("/", async (req,res) => {
    const notes = await Note.find();
    res.render("index", { notes });
});

router.post()