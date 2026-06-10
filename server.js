const express = require("express");
const mongoose = require("mongoose");
const Lead = require("./models/Lead");

const app = express();

app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/crm");

app.post("/lead", async(req,res)=>{
    const lead = await Lead.create(req.body);
    res.json(lead);
});

app.get("/leads", async(req,res)=>{
    const leads = await Lead.find();
    res.json(leads);
});

app.listen(3000,()=>{
    console.log("Server Running");
});