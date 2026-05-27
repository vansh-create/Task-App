import React from "react";
import Dot from "../Components/Dot";

const Card = () => {
  return (
    <div className="bg-[#f6f5df] flex flex-col justify-between rounded-lg w-50 h-70 px-2 pb-2 text-black overflow-clip">
      <div className="flex justify-evenly mt-1">
        <Dot />
        <Dot />
        <Dot />
        <Dot />
        <Dot />
        <Dot />
        <Dot />
        <Dot />
      </div>

      <h2 className="text-xl font-bold ">Lorem ipsum dolor</h2>
      <p className="h-[60%] font-medium text-gray-600 overflow-y-scroll ">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corrupti ullam
        ipsa officiis provident praesentium, cupiditate, labore quod dolorum
        numquam voluptate saepe magni, minus necessitatibus voluptates?
      </p>
      <button className="bg-red-500 cursor-pointer hover:bg-red-600 text-white py-1 rounded-lg">
        Delete
      </button>
    </div>
  );
};

export default Card;
