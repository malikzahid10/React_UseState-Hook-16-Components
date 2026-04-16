import React, { useState } from "react";

const InpCount = () => {
  const [data, setData] = useState("");
  const maxLen = 50;
  return (
    <div>
      <input
        value={data}
        onChange={(e) => setData(e.target.value)}
        maxLength={maxLen}
        className="text-md rounded-lg m-20 py-2 px-4 border border-gray-300 w-[350px]"
        type="text"
        placeholder="search"
      />
      <p className="ml-20 mt-10 text-3xl">
        {data.length}/{maxLen}
      </p>
    </div>
  );
};

export default InpCount;
