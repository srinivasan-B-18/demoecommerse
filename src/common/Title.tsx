import React from "react";

interface TitleProps {
  title: string;
  des: string;
}

const Title = ({ title, des }: TitleProps) => {
  return (
    <div className="p-4">
      <h1 className="text-2xl uppercase text-green-800">{title}</h1>
      <p className="text-sm mt-2 underline uppercase text-gray-600">{des}</p>
    </div>
  );
};

export default Title;