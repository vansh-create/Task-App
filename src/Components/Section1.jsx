import React from "react";

const Section1 = () => {
  return (
    <div className="w-1/2 h-full flex flex-col gap-4 border-white border-r-2 p-6">
      <h1 className="text-4xl font-bold">Add Notes</h1>
      <input className="border-2 border-white rounded-lg p-2 text-xl" type="text" name="title" placeholder="Enter Title" />
      <textarea className="border-2 w-full min-h-40 border-white rounded-lg p-2 text-xl" type="text" name="description" placeholder="Enter Description" />
      <button className="bg-[#5941E3] hover:bg-[#4a2fe3] cursor-pointer rounded-2xl py-2 font-semibold text-xl">
        Add Task
      </button>
    </div>
    
  );
};

export default Section1;
