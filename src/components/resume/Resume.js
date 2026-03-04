import React, { useState } from "react";
import Title from "../layouts/Title";
import Education from "./Education";
import Skills from "./Skills";
import Experience from "./Experience";

const Resume = () => {
  const [educationData, setEducationData] = useState(true);
  const [skillData, setSkillData] = useState(false);
  const [experienceData, setExperienceData] = useState(false);

  return (
    <section id="resume" className="w-full py-20 border-b-[1px] border-b-black">
      <div className="flex justify-center items-center text-center">
        <Title title="3 + YEARS OF EXPERIENCE" des="My Resume" />
      </div>

      {/* Tabs */}
      <div className="mt-10">
        <ul className="w-full grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3 gap-4">
          <li
            onClick={() => {
              setEducationData(true);
              setSkillData(false);
              setExperienceData(false);
            }}
            className={`cursor-pointer p-2 text-center ${
              educationData
                ? "border-designColor rounded-lg border-2"
                : "border-transparent"
            } resumeLi`}
          >
            Education
          </li>

          <li
            onClick={() => {
              setEducationData(false);
              setSkillData(true);
              setExperienceData(false);
            }}
            className={`cursor-pointer p-2 text-center ${
              skillData ? "border-designColor rounded-lg border-2" : "border-transparent"
            } resumeLi`}
          >
            Professional Skills
          </li>

          <li
            onClick={() => {
              setEducationData(false);
              setSkillData(false);
              setExperienceData(true);
            }}
            className={`cursor-pointer p-2 text-center ${
              experienceData ? "border-designColor rounded-lg border-2" : "border-transparent"
            } resumeLi`}
          >
            Experience
          </li>
        </ul>
      </div>

      {/* Render section based on selected tab */}
      <div className="mt-10">
        {educationData && <Education />}
        {skillData && <Skills />}
        {experienceData && <Experience />}
      </div>
    </section>
  );
};

export default Resume;
