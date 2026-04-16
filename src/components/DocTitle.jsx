import React from "react";

const DocTitle = () => {
  const changeText = () => {
    document.title = "MalikSahaab";
  };

  return (
    <div>
      <button
        onClick={changeText}
        className="m-20 text-xl text-white bg-rose-500 py-2 px-4 rounded-lg cursor-pointer"
      >
        Change
      </button>
    </div>
  );
};

export default DocTitle;
