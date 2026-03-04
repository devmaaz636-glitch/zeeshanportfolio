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
      {/* Professional Experience */}
      <div className="w-full md:w-1/2">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px] uppercase">
            2021 - Present
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Professional Experience
          </h2>
        </div>

        <div className="mt-6 md:mt-14 w-full border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Senior WordPress Developer"
            subTitle="Bright Ideas Communications (Oct 2023 - Present)"
            result="Remote"
            des="Led complete WordPress projects for international clients, developing custom themes, conversion-focused landing pages, and high-performance websites."
          />

          <ResumeCard
            title="WordPress Developer"
            subTitle="Tech Solutions Pro (Feb 2022 - Oct 2023)"
            result="Agency"
            des="Designed responsive WordPress websites, customized themes and plugins, and maintained performance, security, and cross-browser compatibility."
          />
        </div>
      </div>

      {/* Freelance & eCommerce */}
      <div className="w-full md:w-1/2">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px] uppercase">
            2021 - Present
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Freelance & eCommerce
          </h2>
        </div>

        <div className="mt-6 md:mt-14 w-full border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Shopify Developer"
            subTitle="Self-Employed (Ongoing)"
            result="Remote"
            des="Delivered complete WordPress and Shopify solutions, building custom themes, optimized WooCommerce stores, and scalable eCommerce platforms."
          />

          <ResumeCard
            title="Performance Specialist"
            subTitle="WooCommerce & Shopify Projects"
            result="Global Clients"
            des="Improved website performance, SEO structure, and checkout flow to enhance usability, boost conversions, and support business growth."
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Experience;
