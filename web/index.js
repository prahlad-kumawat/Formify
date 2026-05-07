import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Form from "./models/Form.js";

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/formify");
mongoose.connection.on("connected", () => {
  console.log("MongoDB Connesdafcted");
});
app.post("/contact", async (req, res) => {
    console.log("API HIT"); 

  try {
    const data = await Form.create(req.body);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/contact", async (req, res) => {
  try {
    const data = await Form.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// app.use("/api/*", shopify.validateAuthenticatedSession());
app.listen(5000, () => console.log("Server running on 5000"));