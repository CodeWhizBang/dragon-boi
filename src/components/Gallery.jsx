import React from "react";
import Image from "./Image";

const Gallery = ({ images }) => {
  console.log(images);
    
  return (
    <div className="flex flex-row gap-5 m-5">
      {images.map((image) => (
        <Image key={image.id} image={image.image} title={image.title} />
      ))}
    </div>
  );
};

export default Gallery;
