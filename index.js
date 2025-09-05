const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const PORT = 9000;

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Socket.IO logic
io.on("connection", (client) => {
  console.log("new user has connected:", client.id);

  client.on("message", (message) => {
    console.log("new user message:", message);
    // send to everyone (including sender)
    io.emit("message", message);
  });
});

// Serve static files
app.use(express.static(path.resolve("./public")));

// Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.resolve("./public/index.html"));
});

// Start server
server.listen(PORT, () => console.log("server started at port:" + PORT));
