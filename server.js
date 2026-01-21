const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
const path = require("path");

const blogsRouter = require("./routes/blogs");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use("/blogs", blogsRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    const port = process.env.PORT || 3000;
    app.listen(port);
  })
  .catch(() => {});                                                                      