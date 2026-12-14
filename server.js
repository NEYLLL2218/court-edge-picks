
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    website: "Court Edge Picks",
    version: "1.0.0"
  });
});

app.get("/api/dashboard", (req, res) => {
  res.json({
    status: "online",
    picks: [],
    message: "Waiting for verified basketball data."
  });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Court Edge Picks running on port ${PORT}`);
});
