import React from "react";

const NewsLetter = () => {
  return (
    <div className="bg-white">
      <div className="bg-[#3882f6] rounded-sm m-20 flex flex-row justify-center items-center">
        <p className="p-20 text-[#f6faff]">
          <b>Keep it updated with Shiba News!</b>
          <br /> Sign up for the latest information right now!
        </p>
        <button className={"bg-blue-400 text-white rounded w-50 h-10 m-5 "}>
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default NewsLetter;
