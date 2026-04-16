import React, { useState } from "react";

const Theme = () => {
  const [bgColor, setBgColor] = useState("white");
  return (
    <div style={{ background: bgColor }} className="min-h-screen w-full">
      <button
        onClick={() => setBgColor(bgColor === "white" ? "black" : "white")}
        className="bg-rose-500 text-white text-lg rounded-lg py-2 px-4 cursor-pointer m-20"
      >
        Toggle
      </button>
    </div>
  );
};

export default Theme;
