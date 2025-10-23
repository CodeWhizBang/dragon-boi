import React from "react";

const Image = ({ image, title }) => {
  return (
    <div>
      <img src={image} alt={title} />
      <p>{title}</p>
    </div>
  );
};

export default Image;
