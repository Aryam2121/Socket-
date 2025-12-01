const express = require('express');
const app = express();
const {Server} = require('socket.io');
const http = require('http');
require('dotenv').config();
const path = require('path');
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {
    const id=socket.id;
    console.log('A user connected',id);        
    socket.on('User-message', (message) => {
        io.emit('User-message', message);

        console.log('A  new User message',message);
    });
}           
);
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});