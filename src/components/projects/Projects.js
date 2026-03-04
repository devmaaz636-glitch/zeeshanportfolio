import React from "react";
import Title from "../layouts/Title";
import ProjectsCard from "./ProjectsCard";

// Images img1 to img19 (all .png)
import img1 from "../../assets/images/projects/img1.png";
import img2 from "../../assets/images/projects/img2.png";
import img3 from "../../assets/images/projects/img3.png";
import img4 from "../../assets/images/projects/img4.png";
import img5 from "../../assets/images/projects/img5.png";
import img6 from "../../assets/images/projects/img6.png";
import img7 from "../../assets/images/projects/img7.png";
import img8 from "../../assets/images/projects/img8.png";
import img9 from "../../assets/images/projects/img9.png";
import img10 from "../../assets/images/projects/img10.png";
import img11 from "../../assets/images/projects/img11.png";
import img12 from "../../assets/images/projects/img12.png";
import img13 from "../../assets/images/projects/img13.png";
import img14 from "../../assets/images/projects/img14.png";
import img15 from "../../assets/images/projects/img15.png";
import img16 from "../../assets/images/projects/img16.png";
import img17 from "../../assets/images/projects/img17.png";
import img18 from "../../assets/images/projects/img18.png";
// import img19 from "../../assets/images/projects/img19.png";

const Projects = () => {
  return (
    <section id="projects" className="w-full py-20 border-b-[1px] border-b-black">
      <div className="flex justify-center items-center text-center">
        <Title
          title="Check out my portfolio and share your feedback!"
          des="Client Projects"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-14">

        <ProjectsCard title="Aesthetic Clinic Dubai" des="Medical WordPress website built for lead generation and bookings." src={img1} />
        <ProjectsCard title="Doctors At Home UAE" des="Healthcare platform offering home medical services." src={img2} />
        <ProjectsCard title="Hair Transplant Clinic" des="SEO-focused clinic website for consultation bookings." src={img3} />
        <ProjectsCard title="STD Test Clinic" des="Medical testing clinic website with fast performance." src={img4} />
        <ProjectsCard title="Dental Clinic Dubai" des="Professional healthcare website with modern UI." src={img5} />
        <ProjectsCard title="Dermatology Clinic" des="WordPress clinic platform built with strong UX." src={img6} />
        <ProjectsCard title="Executive Limo Service" des="Corporate transport website with booking-focused layout." src={img7} />
        <ProjectsCard title="UK Removal Company" des="Service business website optimized for SEO and speed." src={img8} />
        <ProjectsCard title="Creative Agency Website" des="Agency WordPress site showcasing services and branding." src={img9} />
        <ProjectsCard title="WooCommerce Shed Store" des="UK WooCommerce store selling outdoor buildings." src={img10} />
        <ProjectsCard title="WooCommerce Auto Store" des="Automotive eCommerce platform with optimized product pages." src={img11} />
        <ProjectsCard title="Shopify Bed Brand" des="Shopify store built for bedding brand." src={img12} />
        <ProjectsCard title="Shopify Fashion Store" des="Modern Shopify store with clean UI." src={img13} />
        <ProjectsCard title="Shopify Pet Brand" des="Shopify design built for niche pet brand." src={img14} />
        <ProjectsCard title="Flower Delivery Store" des="Elegant Shopify flower delivery store." src={img15} />
        <ProjectsCard title="Perfume Brand Store" des="Premium Shopify fragrance store." src={img16} />
        <ProjectsCard title="Custom Clinic Platform" des="Custom-built healthcare platform." src={img17} />
        <ProjectsCard title="Webflow Agency Site" des="Modern Webflow site with animations." src={img18} />
        {/* <ProjectsCard title="Corporate Business Website" des="Professional WordPress corporate site." src={img19} /> */}

      </div>
    </section>
  );
};

export default Projects;
