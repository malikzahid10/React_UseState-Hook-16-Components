import React, { useState } from "react";

const Pass = () => {
  const [isType, setIsType] = useState("password");
  return (
    <div>
      <input
        className="border border-gray-400 text-md font-semibold py-1 px-4 rounded-lg m-20"
        type={isType}
        placeholder="search"
      />
      <button
        onClick={() => setIsType(isType === "password" ? "text" : "password")}
        className="bg-blue-600 text-white py-1 px-3 font-semibold rounded-sm text-md"
      >
        Toggle
      </button>
    </div>
  );
};

export default Pass;
