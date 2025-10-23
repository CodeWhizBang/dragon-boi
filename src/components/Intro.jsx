import React from "react";
import babyDragonImage from '../assets/baby-dragon.png'
const Intro = ({ className }) => {
  return (
    <div className={className}>
      <div className={"flex flex-col m-10"}>
        <h2 className={"text-white text-5xl mb-5"}>This is a Shiba Inu Fanpage</h2>
        <p className={"text-white m-2"}>
          Shibas are considered as heckin good bois all over the world. This
          page is dedicated to these good bois. Enjoy.{" "}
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
