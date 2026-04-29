const express = require("express");
const path = require("path");
const server = express();

server.get("/.well-known/apple-app-site-association", (req, res) => {
  res.type("application/json");
  res.sendFile(
    path.join(__dirname, ".well-known", "apple-app-site-association"),
    { dotfiles: "allow" }
  );
});

server.get("/.well-known/assetLinks.json", (req, res) => {
  res.type("application/json");
  res.sendFile(
    path.join(__dirname, ".well-known", "assetLinks.json"),
    { dotfiles: "allow" }
  );
});

server.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});