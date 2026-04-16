import React, { useState } from "react";

const Able = () => {
  const [enable, setEnable] = useState(false);
  return (
    <div>
      <input
        className="border border-gray-300 py-2 px-4 text-xl rounded-sm m-10"
        type="text"
        disabled={enable}
        placeholder="search.."
      />
      <button
        onClick={() => {
          setEnable((pre) => !pre);
        }}
        className="ml-10 bg-red-500 text-white text-xl rounded-sm py-2 px-4"
      >
        Click
      </button>
    </div>
  );
};

export default Able;
