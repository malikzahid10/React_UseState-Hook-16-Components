import React, { useState } from "react";

const ButtCount = () => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button
        onClick={() => setCount((pre) => pre + 1)}
        className="text-white text-md font-semibold bg-green-500 py-2 px-4 rounded-lg cursor-pointer m-20"
      >
        Click
      </button>
      <p className="m-20 text-5xl">Clicked : {count} Times</p>
    </div>
  );
};

export default ButtCount;
