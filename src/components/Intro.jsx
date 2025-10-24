import React from "react";
import babyDragonImage from "../assets/baby-dragon.png";
const Intro = ({ className }) => {
  return (
    <div className={className}>
      <div className={"flex flex-col m-10"}>
        <h2 className={"text-white text-5xl mb-5"}>
          Rory, The Littlest Dragon: A Puff of Cuteness!
        </h2>
        <p className={"text-white m-2"}>
          Welcome, fellow dragon lovers, to the official fan page of Rory, the
          Littlest Dragon!
        </p>
        <button className={"bg-blue-400 text-white rounded w-50 h-10 "}>
          Sign Up
        </button>
      </div>
      <img className="w-100" src={babyDragonImage} alt="Baby Dragon" />
    </div>
  );
};

export default Intro;
