import React, { useState } from "react";

const Counter = () => {
  const [data, setData] = useState(0);

  const decre = () => {
    if (data > 0) {
      setData((pre) => pre - 1);
    }
  };

  return (
    <div>
      <h1 className="text-[90px] font-semibold text-center">{data}</h1>
      <div className="mt-6 flex justify-center gap-4">
        <button
          onClick={() => setData((pre) => pre + 1)}
          className="bg-red-500 text-white py-2 px-4 font-semibold text-xl cursor-pointer"
        >
          Increment +
        </button>
        <button
          onClick={decre}
          className="bg-blue-500 text-white py-2 px-4 font-semibold text-xl cursor-pointer"
        >
          Decrement -
        </button>
        <button
          onClick={() => setData(0)}
          className="bg-green-500 text-white py-2 px-4 font-semibold text-xl cursor-pointer"
        >
          Reset 0
        </button>
      </div>
    </div>
  );
};

export default Counter;
