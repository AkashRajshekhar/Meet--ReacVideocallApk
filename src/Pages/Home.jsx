import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
   let navigate = useNavigate()
  let [input, setInput] = useState("");
  function handlejoin(){ 
navigate(`/room/${input}`)
  }
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-2xl w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-white mb-6">
          Video Calling Meet
        </h1>

        <p className="text-gray-400 mb-6">
          Enter a room ID to start or join a meeting
        </p>

        <input
          onChange={(e) => {
            setInput(e.target.value);
          }}
          value={input}
          type="text"
          placeholder="Enter Room ID"
          className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white 
          placeholder-gray-400 focus:outline-none focus:ring-2 
          focus:ring-blue-500 mb-4"
        />

        <button
        onClick={handlejoin}
          className="w-full bg-blue-600 hover:bg-blue-700 
          text-white font-semibold py-3 rounded-lg 
          transition duration-300"
        >
          Join Now
        </button>
      </div>
    </div>
  );
};

export default Home;
