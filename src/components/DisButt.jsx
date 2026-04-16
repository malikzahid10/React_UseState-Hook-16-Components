import React, { useState } from "react";

const DisButt = () => {
  const [idDisable, setIsDisable] = useState(false);
  return (
    <div>
      <button
        onClick={() => setIsDisable(true)}
        disabled={idDisable}
        className="text-white bg-blue-500 text-md rounded-lg font-semibold py-2 px-4 cursor-pointer m-20"
      >
        Disabled
      </button>
    </div>
  );
};

export default DisButt;
