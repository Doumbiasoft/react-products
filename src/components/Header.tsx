import React from "react";
interface IProps {
  titles: string[];
}
const Header: React.FC<IProps> = ({ titles }) => {
  return (
    <>
      <div className="flex flex-row items-center justify-between">
        <div className="flex justify-between w-full">
          {titles.map((title, index) => (
            <h1
              key={index + 1}
              className="text-2xl font-semibold text-center mb-4"
            >
              {title}
            </h1>
          ))}
        </div>
        <div></div>
      </div>
    </>
  );
};

export default Header;
