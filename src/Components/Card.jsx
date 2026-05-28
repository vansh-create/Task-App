import React from "react";
import Dot from "../Components/Dot";

const Card = ({ data, id, title, description, setTask }) => {

  const deleted = () => {
    const newData = data.filter((_, index) => {
      return index !== id;
    });

    setTask(newData)
  };

  return (
    <div className="bg-[#f6f5df] flex flex-col justify-between rounded-lg h-50 w-35 md:h-55 lg:w-50 lg:h-70 px-2 pb-2 text-black overflow-clip">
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

      <h2 className="text-xl font-bold ">{title}</h2>
      <p className="h-[60%] font-medium text-gray-600 overflow-y-scroll ">
        {description}
      </p>
      <button
        onClick={deleted}
        className="bg-red-500 cursor-pointer hover:bg-red-600 text-white py-1 rounded-lg"
      >
        Delete
      </button>
    </div>
  );
};

export default Card;
