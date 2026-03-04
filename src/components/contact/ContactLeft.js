import React from "react";
import { FaLinkedinIn } from "react-icons/fa";
import contact from "../../assets/images/contact/contact.jpg";
import { FaGithub } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const ContactLeft = () => {
  return (
    <div className="w-full lgl:w-[35%] h-full bg-gradient-to-r from-[#1e2024] to-[#23272b] p-4 lgl:p-8 rounded-lg shadow-shadowOne flex flex-col gap-8 justify-center">
      <img
        className="w-full h-64 object-cover rounded-lg mb-2"
        src={contact}
        alt="contactImg"
      />
      <div className="flex flex-col gap-4">
        <h3 className="text-3xl font-bold text-white">M Zeeshan Khan</h3>
        <p className="text-lg font-normal text-gray-400">
          🔹Software Enginner | Full-Stack WordPress Developer
        </p>
        <p className="text-base text-gray-400 tracking-wide">
          Feel free to get in touch with me for any inquiries, collaborations,
          or project discussions. I'm always open to new opportunities and
          excited to connect with professionals from various fields.
        </p>

        <p className="text-base text-gray-400 flex items-center gap-2">
          Phone: <span className="text-lightText">+92 - 3345454434</span>
        </p>
        <p className="text-base text-gray-400 flex items-center gap-2">
          Email:{" "}
          <span className="text-lightText"></span>
        </p>
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="text-base uppercase font-titleFont mb-4">Find me in</h2>
        <div className="flex gap-4">
        
          <a href="Zeeshanafridi8413@gmail.com" className="bannerIcon">
            <SiGmail />
          </a>
          <a
            href="https://www.linkedin.com/in/zeeshan-wordpress-developer/"
            className="bannerIcon"
          >
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactLeft;
