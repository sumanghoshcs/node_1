const ChatRoom = require("./chatRoom");

const chat = new ChatRoom();

chat.on("join", (user) => {
  console.log(`${user} has join the chat`);
});
chat.on("message", (user, message) => {
  console.log(`${user} : ${message}`);
});

chat.on("leave", (user) => {
  console.log(`${user} : has left the chat`);
});

chat.join("Suman");
chat.join("Poulomi");
chat.join("Tanima");

chat.sendMessage("Suman", "I love You");
chat.sendMessage("Poulomi", "I love You too");
chat.sendMessage("Tanima", "Bye");
chat.sendMessage("Rabi", "fuck");

chat.leave("Tanima");
chat.leave("Sima");
chat.leave("Suman");
chat.leave("Poulomi");

chat.join("Suman");
