import express from "express";
import {Server} from "socket.io";
import {createServer} from "http";
import cors from "cors";
// import jwt from "jsonwebtoken";
// import cookieParser from "cookie-parser";
const port=8800;
const app=express();
const server=createServer(app);

const io=new Server(server,{
    cors:{
        origin:"*",
        method:["GET","POST"],
        credentials:true,
    }
});

app.use(cors({
    origin:"http://localhost:5175",
    method:["GET","POST"],
    credentials:true,
}));
// const user=false;
// io.use((socket,next)=>{
//     cookieParser()(socket.request,socket.request.res,(err)=>{
//         if(err) return next(err);
//         const token=socket.request.cookies.token;
//         if(!token){
//             return next(new Error("Authentication Error"));
//         }
//         const decoded=jwt.verify(token,"asdfghbfvdcsadfgv");
//     });
//     if(user) next();
// })
io.on("connection",(socket)=>{
    console.log("User connected",socket.id);

    socket.on("message",({room,message})=>{
        console.log({room,message});
        io.to(room).emit("receive-message",message);
    })

    socket.on("join-room",(room)=>{
        socket.join(room);
    })
})


app.get('/',(req,res)=>{
    console.log("hello world");
})

// app.get("/login",(req,res)=>{
//     const token=jwt.sign({_id: "asdfsgfdsewrgtr", key: "asdfghbfvdcsadfgv"});
//     res.cookie("token",token,{httpOnly:true,secure:true,sameSite:"none"}).json({
//         message:"Login Success",
//     })
// });
server.listen(port,()=>{
    console.log("Server is running on port");
})