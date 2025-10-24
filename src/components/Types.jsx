import Gallery from "./Gallery";
import cricketImage from "../assets/cricket.png";
import foodImage from "../assets/food.png";
import breakFastImage from "../assets/breakfast.png";
import dinnerImage from "../assets/dinner.png";

const images = [
  { id: 1, image: cricketImage, title: "Rory playing cricket." },
  { id: 2, image: breakFastImage, title: "Rory's mom feeding him breakfast" },
  { id: 3, image: foodImage, title: "Rory eating food with friends." },
  { id: 4, image: dinnerImage, title: "Rory eating food with his family" },
];

const Types = ({ className }) => {
  return (
    <div className={className}>
      <h3 className="text-black font-bold text-3xl">Rory's Daily Activities</h3>
      <Gallery images={images} />
    </div>
  );
};

export default Types;
