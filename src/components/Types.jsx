import React from "react";
import Gallery from "./Gallery";
import dragonImage from "../assets/baby-dragon.png";
import cricketImage from "../assets/cricket.png";
import foodImage from "../assets/food.png";
import breakFastImage from "../assets/breakfast.png";
import dinnerImage from "../assets/dinner.png";

const images = [
  { id: 1, image: cricketImage, title: "Baby dragon playing cricket." },
  { id: 2, image: breakFastImage, title: "Baby Dragon's mom feeding him breakfast" },
  { id: 3, image: foodImage, title: "Baby Dragon eating food with friends." },
  { id: 4, image: dinnerImage, title: "Baby dragon eating food with his family" },
];

const Types = ({ className }) => {
  return (
    <div className={className}>
      <h3 className="text-black font-bold text-3xl">Types of Good Bois</h3>
      <Gallery images={images} />
    </div>
  );
};

export default Types;
