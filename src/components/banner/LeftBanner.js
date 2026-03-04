import React from "react";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import Media from "./Media";

const LeftBanner = () => {
  const [text] = useTypewriter({
   words: [
  "Full-Stack WordPress Developer",
  "Custom Theme & Plugin Specialist",
  "PHP • JavaScript • MySQL Expert",
  "Performance & Security Focused",
  "Scalable & SEO-Optimized Solutions"
],

    loop: true,
    typeSpeed: 20,
    deleteSpeed: 10,
    delaySpeed: 2000,
  });
  return (
    <div className="w-full lgl:w-1/2 flex flex-col gap-20">
      <div className="flex flex-col gap-5">
        <h4 className=" text-lg font-normal">SHOWCASING MY JOURNEY IN CODE</h4>
        <h1 className="text-6xl font-bold text-white">
          I, am <span className="text-designColor capitalize">M Zeeshan Khan</span>
        </h1>
        <h2 className="text-4xl font-bold text-white">
          a <span>{text}</span>
          <Cursor
            cursorBlinking="false"
            cursorStyle="|"
            cursorColor="#ff014f"
          />
        </h2>
        <p className="text-base font-bodyFont leading-6 tracking-wide">
          I’m Zeeshan, a Full Stack WordPress Developer with a Bachelor of Computer Science (BSCS) from Pir Mehr Ali Shah Arid Agriculture University, Rawalpindi. I specialize in designing and developing responsive, scalable, and visually engaging websites using WordPress, WooCommerce, PHP, JavaScript, and modern web technologies. My coursework included Process Design and Project Management, which supports my structured approach to building high-quality digital solutions.
        </p>
      </div>
      {/* Media */}
      <Media />
    </div>
  );
};

export default LeftBanner;
