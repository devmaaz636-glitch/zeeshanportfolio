import React from "react";
import Title from "../layouts/Title";
import Card from "./Card";
import { featuresData } from "../../data/data";

/**
 * Features Section
 * ----------------
 * Displays all service/feature cards in a responsive grid
 */
const Features = () => {
  return (
    <section
      id="features"
      className="w-full py-24 border-b-[1px] border-b-black text-[17px] md:text-[18px]"
    >
      {/* Section Title */}
      <Title title="Features" des="What Zeeshan Does" />

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 xl:gap-20 mt-10">
        {featuresData.map((item) => (
          <Card item={item} key={item.id} />
        ))}
      </div>
    </section>
  );
};

export default Features;
