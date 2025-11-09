import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

interface User {
    socket: WebSocket;
    room: string;
}
let allSockets: User[] = [];


wss.on("connection", (socket) => {


    socket.on("message", (message) => {
        // @ts-ignore
        const parsedMessage = JSON.parse(message);
        if (parsedMessage.type == "join") {
            console.log("user joined room " + parsedMessage.payload.roomId);
            allSockets.push({
                socket,
                room: parsedMessage.payload.roomId
            })
        }  
        if (parsedMessage.type == "chat") {
            console.log("user wants to chat");
            let currentUserRoom = null;
            for (let i = 0; i < allSockets.length; i++) {
                const user = allSockets[i];
                if (!user) continue;

                if (user.socket == socket) {
                    currentUserRoom = user.room
                }
            }

            for (let i = 0; i< allSockets.length; i++) {
                const user = allSockets[i];
                if (!user) continue;
                if (user.room == currentUserRoom) {
                    user.socket.send(parsedMessage.payload.message.toString())
                }
            }
        }
    })

   
})
