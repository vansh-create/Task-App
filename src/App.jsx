import React, { useState } from "react";
import Section1 from "./Components/Section1";
import Section2 from "./Components/Section2";
import { useEffect } from "react";

const App = () => {
  const [Task, setTask] = useState(() => {
    const savedTasks = localStorage.getItem("Task");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("Task", JSON.stringify(Task));
  }, [Task]);

  return (
    <div className=" text-white max-w-full h-screen flex flex-col md:flex-row">
      <Section1 Task={Task} setTask={setTask} />
      <Section2 setTask={setTask} Task={Task} />
    </div>
  );
};

export default App;
