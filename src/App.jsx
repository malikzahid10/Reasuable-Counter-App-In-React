import React, { useState } from "react";
import Header from "./components/Header";
import Count from "./components/Count";
import GroupButton from "./components/GroupButton";

const App = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((pre) => pre + 1);
  };

  const handleDecrement = () => {
    if (count > 0) {
      setCount((pre) => pre - 1);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="min-h-screen p-6 flex flex-col items-center gap-5">
      <Header title={"React Counter App"} />
      <Count count={count} />
      <GroupButton
        handleIncrement={handleIncrement}
        handleDecrement={handleDecrement}
        handleReset={handleReset}
      />
    </div>
  );
};

export default App;
