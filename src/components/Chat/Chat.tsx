"use client";

import { useEffect } from "react";

export default function Chat() {
  useEffect(() => {
    const socket = new WebSocket(
      "ws://localhost:3001"
    );

    socket.onopen = () => {
      console.log("Connected!");
    };

    socket.onmessage = (event) => {
      console.log("Message:", event.data);
    };

    socket.onclose = () => {
      console.log("Disconnected!");
    };

    socket.onerror = (error) => {
      console.log("WebSocket Error:", error);
    };

    return () => {
      socket.close();
    };
  }, []);

  return <h1>Chat Application</h1>;


//   if (socket.readyState === WebSocket.OPEN) {
//   socket.send("Hello Server");
// }
}