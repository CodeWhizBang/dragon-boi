import React from "react";

export const Quote = ({ content, author }) => {
  return (
    <div className="bg-[#e5e7eb] flex flex-col items-center">
      <p className="text-4xl pt-10 pb-10 pr-40 pl-40">{content}</p>
      <p className="font-bold pl-100 pb-10">{author}</p>
    </div>
  );
};
