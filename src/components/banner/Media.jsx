import React from "react";
import { FaLinkedinIn, FaWordpress } from "react-icons/fa";
import { SiGmail, SiShopify, SiWoocommerce, SiWebflow } from "react-icons/si";

const Media = () => {
  return (
    <div className="flex flex-col xl:flex-row gap-8 justify-between">
      
      {/* ========= SOCIAL LINKS ========= */}
      <div>
        <h2 className="text-base uppercase font-titleFont mb-4">Find me in</h2>
        <div className="flex gap-5 text-2xl">
          
          <a
            href="Zeeshanafridi8413@gmail.com"
            className="w-14 h-14 bg-[#1e1e1e] text-gray-200 flex items-center justify-center rounded-lg shadow-lg hover:bg-designColor hover:text-white transition-all duration-300"
            title="Gmail"
          >
            <SiGmail />
          </a>

          <a
            href="https://www.linkedin.com/in/zeeshan-wordpress-developer/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 bg-[#1e1e1e] text-gray-200 flex items-center justify-center rounded-lg shadow-lg hover:bg-designColor hover:text-white transition-all duration-300"
            title="LinkedIn"
          >
            <FaLinkedinIn />
          </a>

        </div>
      </div>

      {/* ========= SKILLS ========= */}
      <div>
        <h2 className="text-base uppercase font-titleFont mb-4">
          BEST SKILL ON
        </h2>

        <div className="flex gap-5 text-3xl">
          
          <span
            className="w-14 h-14 bg-[#1e1e1e] text-gray-200 flex items-center justify-center rounded-lg shadow-lg hover:bg-designColor hover:text-white transition-all duration-300"
            title="WordPress"
          >
            <FaWordpress />
          </span>

          <span
            className="w-14 h-14 bg-[#1e1e1e] text-gray-200 flex items-center justify-center rounded-lg shadow-lg hover:bg-designColor hover:text-white transition-all duration-300"
            title="WooCommerce"
          >
            <SiWoocommerce />
          </span>

          <span
            className="w-14 h-14 bg-[#1e1e1e] text-gray-200 flex items-center justify-center rounded-lg shadow-lg hover:bg-designColor hover:text-white transition-all duration-300"
            title="Shopify"
          >
            <SiShopify />
          </span>

          <span
            className="w-14 h-14 bg-[#1e1e1e] text-gray-200 flex items-center justify-center rounded-lg shadow-lg hover:bg-designColor hover:text-white transition-all duration-300"
            title="Webflow"
          >
            <SiWebflow />
          </span>

        </div>
      </div>
    </div>
  );
};

export default Media;
