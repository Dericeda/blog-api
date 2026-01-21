const express = require("express");
const mongoose = require("mongoose");
const Blog = require("../models/Blog");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { title, body, author } = req.body;

    if (!title || !body) {
      return res.status(400).json({ error: "title and body are required" });
    }

    const blog = await Blog.create({ title, body, author });
    res.status(201).json(blog);
  } catch (e) {
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.status(200).json(blogs);
  } catch (e) {
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid id" });
    }

    const blog = await Blog.findById(id);
    if (!blog) return res.status(404).json({ error: "Not found" });

    res.status(200).json(blog);
  } catch (e) {
    res.status(500).json({ error: "Server error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, body, author } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid id" });
    }

    if (title === "" || body === "") {
      return res.status(400).json({ error: "Fields cannot be empty" });
    }

    const blog = await Blog.findByIdAndUpdate(
      id,
      { title, body, author },
      { new: true, runValidators: true }
    );

    if (!blog) return res.status(404).json({ error: "Not found" });

    res.status(200).json(blog);
  } catch (e) {
    res.status(500).json({ error: "Server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid id" });
    }

    const blog = await Blog.findByIdAndDelete(id);
    if (!blog) return res.status(404).json({ error: "Not found" });

    res.status(200).json({ message: "Deleted" });
  } catch (e) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
