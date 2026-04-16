import React, { useState } from "react";

const Colors = () => {
  const [changeCol, setChangeCol] = useState("black");
  return (
    <div>
      <h1 style={{ color: changeCol }} className="text-5xl m-20 font-semibold">
        Zahid Malik
      </h1>
      <button
        onClick={() => setChangeCol("red")}
        className="bg-green-500 text-xl py-2 px-4 text-white ml-20 cursor-pointer"
      >
        Change
      </button>
    </div>
  );
};

export default Colors;
