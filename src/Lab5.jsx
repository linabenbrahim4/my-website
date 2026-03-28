import React from "react";

const Search = () => {
  const handleChange = (event) => {
    console.log(event.target.value);
    console.log("User is typing...");
  };

  return (
    <div>
      <h2>Lab 5</h2>
      <input type="text" onChange={handleChange} />
    </div>
  );
};

const Lab5 = () => {
  return (
    <div>
      <Search />
    </div>
  );
};

export default Lab5;

/*
Reflection:

Concise body arrow functions are used when returning a single expression.

Block body arrow functions are used when we need more logic (like event handlers).

The event object contains information about the event, including target.value which holds the input value.
*/