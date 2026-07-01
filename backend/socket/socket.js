const { Server } = require("socket.io");

function initializeSocket(server) {

    const io = new Server(server, {
        cors: {
            origin: "http://localhost:3000",
            methods: ["GET", "POST"]
        }
    });

    io.on("connection", (socket) => {

        console.log("User Connected");

        socket.on("send_message", (message) => {

            io.emit("receive_message", {

                ...message,

                time: new Date().toLocaleTimeString()

            });

        });

        socket.on("disconnect", () => {

            console.log("User Disconnected");

        });

    });

}

module.exports = initializeSocket;