import React, { useState } from "react";

const ParaTogle = () => {
  const [showData, setShowData] = useState(true);
  return (
    <div>
      {showData && (
        <p className="text-4xl text-red-600 ml-20 mt-20 mb-10">
          My Name is Zahid Malik
        </p>
      )}
      <button
        onClick={() => setShowData(!showData)}
        className="py-2 px-4 bg-green-500 text-white cursor-pointer rounded-lg text-md ml-20"
      >
        {showData ? "Hide" : "Show"}
      </button>
    </div>
  );
};

export default ParaTogle;
