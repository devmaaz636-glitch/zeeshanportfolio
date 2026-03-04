import React from "react";
import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

const Experience = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="py-12 font-titleFont flex flex-col gap-10 md:flex-row md:gap-20"
    >
      {/* Work Experience */}
      <div className="w-full md:w-1/2">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">Feb 2022 - Present</p>
          <h2 className="text-3xl md:text-4xl font-bold">Work Experience</h2>
        </div>
        <div className="mt-6 md:mt-14 w-full border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Senior WordPress Developer"
            subTitle="Bright Ideas Communications - Oct 2023 - Present"
            result="Dubai"
            des="Led WordPress projects for international clients including aesthetic clinics. Developed custom themes, landing pages, and optimized websites for performance. Collaborated with marketing teams to improve conversions. Recognized as Employee of the Month – Dec 2025."
          />
          <ResumeCard
            title="WordPress Developer"
            subTitle="Tech Solutions Pro - Feb 2022 - Oct 2023"
            result="Remote"
            des="Designed and developed responsive WordPress websites for business and service clients. Customized themes and plugins, ensured website speed optimization, security, and cross-browser compatibility."
          />
        </div>
      </div>

      {/* Freelance / Additional Experience */}
      <div className="w-full md:w-1/2">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">2022 - Present</p>
          <h2 className="text-3xl md:text-4xl font-bold">Freelance Experience</h2>
        </div>
        <div className="mt-6 md:mt-14 w-full border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Freelance WordPress & Shopify Developer"
            subTitle="Self-Employed"
            result="Remote"
            des="Built high-performance WordPress and Shopify websites for global clients. Specialized in eCommerce stores, custom themes, plugin integrations, and conversion-focused solutions."
          />
          <ResumeCard
            title="Custom Web Development Projects"
            subTitle="Various Clients"
            result="Remote"
            des="Delivered end-to-end projects including WooCommerce stores, Shopify shops, and Webflow websites. Focused on usability, SEO, and responsive design."
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Experience;
