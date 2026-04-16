import React, { useState } from "react";

const InpClr = () => {
  const [data, setData] = useState("");
  return (
    <div>
      <input
        onChange={(e) => setData(e.target.value)}
        value={data}
        className="border border-gray-400 text-md rounded-lg py-2 px-4 ml-10 mt-10"
        type="text"
        placeholder="search"
      />
      <button
        onClick={() => setData("")}
        className="bg-green-500 text-white py-2 px-4 text-md rounded-lg cursor-pointer ml-6"
      >
        Reset
      </button>
    </div>
  );
};

export default InpClr;
