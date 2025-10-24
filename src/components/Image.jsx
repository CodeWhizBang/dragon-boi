import React from "react";

const Image = ({ image, title }) => {
  return (
    <div>
      <img className="border-blue-500 border-5 rounded-2xl " src={image} alt={title} />
      <p>{title}</p>
    </div>
  );
};

export default Image;
