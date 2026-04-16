import React, { useState } from "react";

const ChangeText = () => {
  const [data, setData] = useState("Zahid Malik");
  return (
    <div>
      <h1 className="text-4xl m-20">{data}</h1>
      <button
        onClick={() => setData("Shahid Malik")}
        className="bg-green-500 text-white gtext-md rounded-lg cursor-pointer py-2 px-4 ml-20"
      >
        Change
      </button>
    </div>
  );
};

export default ChangeText;
