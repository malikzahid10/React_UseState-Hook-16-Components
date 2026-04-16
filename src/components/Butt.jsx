import React, { useState } from "react";

const Butt = () => {
  const [text, setText] = useState("Show");
  return (
    <div>
      <button
        onClick={() => setText(text === "Show" ? "Hide" : "Show")}
        className="text-xl font-semibold py-2 px-4 bg-blue-500 text-white m-20 cursor-pointer rounded-lg"
      >
        {text}
      </button>
    </div>
  );
};

export default Butt;
