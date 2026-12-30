import express from "express";
let app = express();

const message = "Hello Taskflow";

app.get("/", (req, res) => {
  res.json({ message: message, time: new Date() });
});

console.log("ready");
