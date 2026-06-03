"use client";

import axios from "axios";
import { useState } from "react";

export default function Home() {
  const [status, setStatus] = useState("");
  const handleButton = async () => {
    try {
      const response = await axios.post("http://localhost:3001/api/pay", {
        movieName: "Money Heist",
        price: 490,
      });

      setStatus(response.data.message);
    } catch (error) {
      setStatus(response.data.message);
    }
  };

  return (
    <>
      <h1>Movie Booking Site</h1>
      <button onClick={handleButton}>Book Ticket</button>
      {status && <p>Status : {status}</p>}
    </>
  );
}
