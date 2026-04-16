import React, { useState } from "react";

const Ui = () => {
  const [search, setSearch] = useState("");
  return (
    <div>
      <input
        onChange={(e) => setSearch(e.target.value)}
        value={search}
        type="text"
        placeholder="search"
        className="border border-gray-400 text-xl font-semibold py-2 px-4 rounded-lg mb-8"
      />
      <p>{search}</p>
    </div>
  );
};

export default Ui;
