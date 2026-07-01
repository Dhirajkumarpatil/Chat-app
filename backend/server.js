const express = require("express");
const http = require("http");
const cors = require("cors");

const authRoutes = require("./routes/authRoute");
const initializeSocket = require("./socket/socket");

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api", authRoutes);


const server = http.createServer(app);


initializeSocket(server);

server.listen(5000, () => {
    console.log("Server Running on Port 5000");
});