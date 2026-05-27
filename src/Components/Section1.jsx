import React from "react";

const Section1 = () => {
  return (
    <div className="w-1/2">
      <title>Add Task</title>
      <Line />
      <label>Title</label>
      <input type="text" name="title" placeholder="Enter title" />
      <label>Description</label>
      <input type="text" name="description" placeholder="Enter Description" />
      <button className="bg-[#5941E3]">
        Add Task
      </button>
    </div>
    
  );
};

export default Section1;
