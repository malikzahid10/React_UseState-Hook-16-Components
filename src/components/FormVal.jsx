import React, { useState } from "react";

const FormVal = () => {
  const [search, setSearch] = useState("");

  const getData = (e) => {
    e.preventDefault();
    console.log(search);
  };
  return (
    <div>
      <form onSubmit={getData}>
        <input
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          className="border border-gray-300 text-md py-2 px-4 rounded-lg ml-20 mt-20"
          type="text"
          placeholder="search"
        />
        <button className="ml-5 text-md text-white bg-green-500 rounded-lg cursor-pointer py-2 px-4">
          Submit
        </button>
      </form>
    </div>
  );
};

export default FormVal;
