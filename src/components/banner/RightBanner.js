import React from "react";
import logo from "../../assets/images/newlogo.png";

const RightBanner = () => {
  return (
    <div className="w-full lgl:w-1/2 flex justify-center items-center relative">
      <img
        src={logo}
        alt="Sadaf Khan"
        className="w-[300px] h-[400px] lgl:w-[500px] lgl:h-[680px] object-cover rounded-full shadow-lg z-10"
      />
      <div className="absolute bottom-0 w-[350px] h-[300px] lgl:w-[500px] lgl:h-[500px] bg-gradient-to-t from-designColor/30 to-transparent rounded-full blur-3xl"></div>
    </div>
  );
};

export default RightBanner;
