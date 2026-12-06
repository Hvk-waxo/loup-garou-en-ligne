
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

const rooms = {};

function generateCode() {
  let code;
  do {
    code = Math.random().toString(36)
      .substring(2, 8).toUpperCase();
  } while (rooms[code]);
  return code;
}

io.on("connection", (socket) => {

  socket.on("createRoom", (name) => {
    const code = generateCode();

    rooms[code] = {
      players: [{
        id: socket.id,
        name: name || "Joueur 1"
      }]
    };

    socket.join(code);
    socket.emit("roomCreated", code);
    io.to(code).emit("playersUpdate", rooms[code].players);
  });

  socket.on("joinRoom", ({ code, name }) => {
    code = String(code || "").toUpperCase();

    if (!rooms[code]) {
      socket.emit("errorMessage", "Code invalide !");
      return;
    }

    if (rooms[code].players.length >= 16) {
      socket.emit("errorMessage", "Partie complète !");
      return;
    }

    rooms[code].players.push({
      id: socket.id,
      name: name || "Joueur"
    });

    socket.join(code);
    socket.emit("roomJoined", code);
    io.to(code).emit("playersUpdate", rooms[code].players);
  });

  socket.on("disconnect", () => {
    for (const code in rooms) {
      rooms[code].players =
        rooms[code].players.filter(
          player => player.id !== socket.id
        );

      if (rooms[code].players.length === 0) {
        delete rooms[code];
      } else {
        io.to(code).emit(
          "playersUpdate",
          rooms[code].players
        );
      }
    }
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("Serveur Loup-Garou lancé !");
});
