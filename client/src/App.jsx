import React, { useEffect, useRef, useState } from "react";
import { Container, Typography, TextField, Button ,Stack} from "@mui/material";
import { io } from "socket.io-client";

const App = () => {
  const socketRef = useRef(null);
  const [message, setMessage] = useState("");
  const [room,setRoom]=useState("");
  const [socketId,setSocketId]=useState("");
  const [messages,setMessages]=useState([]);
  const [roomName,setRoomName]=useState("");
  useEffect(() => {
    // create socket once and store in ref
    socketRef.current = io("http://localhost:8800");
    socketRef.current.on("connect", () => {
      setSocketId(socketRef.current.id);
      console.log("connected", socketRef.current.id);
    });

    socketRef.current.on("receive-message",(data)=>{
      console.log(data);
      setMessages((prev)=>[...prev,data]);
    })
    // cleanup on unmount
    return () => {
      if (socketRef.current) {
        socketRef.current.off("connect");
        socketRef.current.disconnect();
      }
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    socketRef.current.emit("message", {message,room});
    setMessage("");
  };

  const handleRoom=(e)=>{
    e.preventDefault();
    socketRef.current.emit("join-room",roomName);
    setRoomName("");
  }
  return (
    <Container maxWidth="sm">
      <Typography variant="h4" component="div" gutterBottom>
        Welcome to socket.io
      </Typography>
      <Typography variant="h4" component="div" gutterBottom>
        {socketId}
      </Typography>
      <form onSubmit={handleRoom}>
        <h5>
          Join Room
        </h5>
        <TextField
          id="outlined-basic"
          label="Room Name"
          variant="outlined"           // correct prop name + lowercase value
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />
         <Button type="submit" variant="contained" color="primary">
          Join
        </Button>
      </form>
      <form onSubmit={handleSubmit}>
        <TextField
          id="outlined-basic"
          label="Message"
          variant="outlined"           // correct prop name + lowercase value
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          id="outlined-basic"
          label="Room"
          variant="outlined"           // correct prop name + lowercase value
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />
        <Button type="submit" variant="contained" color="primary">
          Send
        </Button>
        <Stack>
          {messages.map((m, i) => {
            const text = m?.message ?? m?.text ?? String(m);
            return (
              <Typography key={i} variant="subtitle1" component="div" gutterBottom>
                {text}
              </Typography>
            );
          })}
        </Stack>
      </form>
    </Container>
  );
};

export default App;
