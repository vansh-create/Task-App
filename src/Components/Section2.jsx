import React from "react";
import Card from "../Components/Card";


const Section2 = () => {
  return (
    <div className="w-1/2 h-full flex flex-col gap-4 border-white border-r-2 p-6">
      <h1 className="text-4xl font-bold">Recent Notes</h1>
      <div className="w-full justify-center h-screen flex gap-4 flex-wrap overflow-y-scroll">
       <Card/>
       <Card/>
       <Card/>
       <Card/>
       <Card/>
       <Card/>
       <Card/>
       <Card/>
       <Card/>
      </div>
    </div>
  );
};

export default Section2;
