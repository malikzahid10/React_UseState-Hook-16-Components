import React, { useState } from "react";
import holly from "../assets/holly.webp";

const Malik = () => {
  const [show, setShow] = useState(true);
  return (
    <div>
      {show && <img className="h-[400px] mb-4" src={holly} alt="image" />}

      <button
        className="py-2 px-4 bg-red-500 text-white text-xl font-semibold cursor-pointer"
        onClick={() => setShow(!show)}
      >
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
};

export default Malik;
