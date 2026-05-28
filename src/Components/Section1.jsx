import React, { useState } from "react";

const Section1 = ({ Task, setTask }) => {
  const [Title, setTitle] = useState("");
  const [Description, setDescription] = useState("");

  function taskHandle() {
    if (Title.trim() !== "" && Description.trim() !== "") {
      const newTask = {
        title: Title,
        description: Description,
      };

      setTask([...Task, newTask]);
      setDescription("");
      setTitle("");
    }
  }

  return (
    <div className="md:w-1/2 h-full flex flex-col gap-4 border-white md:border-r-2 p-6">
      <h1 className="text-4xl font-bold">Add Notes</h1>
      <input
        value={Title}
        onChange={(e) => setTitle(e.target.value)}
        className="border-2 border-white rounded-lg p-2 text-xl"
        type="text"
        name="title"
        placeholder="Enter Title"
      />
      <textarea
        value={Description}
        onChange={(e) => setDescription(e.target.value)}
        className="border-2 w-full min-h-40 border-white rounded-lg p-2 text-xl"
        name="description"
        placeholder="Enter Description"
      />
      <button
        onClick={taskHandle}
        className="bg-[#5941E3] hover:bg-[#4a2fe3] cursor-pointer rounded-2xl py-2 font-semibold text-xl"
      >
        Add Task
      </button>
    </div>
  );
};

export default Section1;
