import React from "react";
import Button from "./Button";

const GroupButton = ({ handleIncrement, handleDecrement, handleReset }) => {
  return (
    <div className="flex justify-center items-center gap-5">
      <Button onClick={handleIncrement} text={"Increment"} />
      <Button onClick={handleDecrement} text={"Decrement"} />
      <Button onClick={handleReset} text={"Reset"} />
    </div>
  );
};

export default GroupButton;
