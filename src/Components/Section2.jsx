import React from "react";
import Card from "../Components/Card";


const Section2 = ({Task, setTask}) => {

  return (
    <div className="w-1/2 h-full flex flex-col gap-4 border-white border-r-2 p-6">
      <h1 className="text-4xl font-bold">Recent Notes</h1>
      <div className="w-full justify-center h-screen flex gap-4 flex-wrap overflow-y-scroll">
          {Task.map((task, index) => <Card  setTask={setTask} data={Task} key={index} id={index} title={task.title} description={task.description} />)}
         
      
      </div>
    </div>
  );
};

export default Section2;
