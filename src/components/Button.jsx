import React from "react";

const Button = ({ text, onClick }) => {
  return (
    <div>
      <button
        onClick={onClick}
        className="border border-amber-500 py-4 px-8 text-2xl cursor-pointer"
      >
        {text}
      </button>
    </div>
  );
};

export default Button;
