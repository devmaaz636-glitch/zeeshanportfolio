import React, { useState } from "react";
import Slider from "react-slick";
import { RiStarFill } from "react-icons/ri";
import { HiArrowRight, HiArrowLeft } from "react-icons/hi";
import Title from "../layouts/Title";
import { quote } from "../../assets";

// Project images
import doc from "../../assets/images/testmonial/doc.jpg";
import dental1 from "../../assets/images/testmonial/dental1.jpg";
import derma1 from "../../assets/images/testmonial/derma1.jpg";
import limo1 from "../../assets/images/testmonial/limo1.jpg";
import uk1 from "../../assets/images/testmonial/uk1.jpg";
import creative1 from "../../assets/images/testmonial/creative1.jpg";
import shopstoreuk from "../../assets/images/testmonial/shopstoreuk.jpg";
import autoparts from "../../assets/images/testmonial/autoparts.jpg";
import bedbrand from "../../assets/images/testmonial/bedbrank.jpg";
import fashionstore from "../../assets/images/testmonial/fashionstore.jpg";
import petBrand from "../../assets/images/testmonial/petbrand.jpg";
import flowerdelivery from "../../assets/images/testmonial/flowerdelivery.jpg";
import perfume from "../../assets/images/testmonial/perfume.jpg";
import enfieldClinic from "../../assets/images/testmonial/enfield.jpg";
import webflow from "../../assets/images/testmonial/webflow.jpg";

function SampleNextArrow(props) {
  const { onClick } = props;
  return (
    <div
      className="w-14 h-12 bg-[#0c1821] hover:bg-black duration-300 rounded-md text-2xl text-gray-400 flex justify-center items-center absolute top-0 right-0 shadow-shadowOne cursor-pointer z-10"
      onClick={onClick}
    >
      <HiArrowRight />
    </div>
  );
}

function SamplePrevArrow(props) {
  const { onClick } = props;
  return (
    <div
      className="w-14 h-12 bg-[#0c1821] hover:bg-black duration-300 rounded-md text-2xl text-gray-400 flex justify-center items-center absolute top-0 right-20 shadow-shadowOne cursor-pointer z-10"
      onClick={onClick}
    >
      <HiArrowLeft />
    </div>
  );
}

const projects = [
  {
    image: doc,
    label: "STD Test Clinic",
    company: "Medical Clinic",
    role: "Healthcare Website",
    projectTitle: "STD Test Clinic",
    period: "via Fiverr",
    review:
      "Zeeshan built a fast, professional medical testing clinic website with excellent performance and a clean, trustworthy design. Outstanding work!",
  },
  {
    image: dental1,
    label: "Dental Clinic Dubai",
    company: "Dental Clinic Dubai",
    role: "Healthcare Website",
    projectTitle: "Dental Clinic Dubai",
    period: "via Fiverr",
    review:
      "A professional healthcare website with modern UI delivered by Zeeshan. The design perfectly represents our brand and has significantly improved patient engagement.",
  },
  {
    image: derma1,
    label: "Dermatology Clinic",
    company: "Dermatology Clinic",
    role: "WordPress Website",
    projectTitle: "Dermatology Clinic",
    period: "via Fiverr",
    review:
      "Zeeshan delivered a top-notch WordPress clinic platform with strong UX. Our patients find it incredibly easy to navigate and book appointments.",
  },
  {
    image: limo1,
    label: "Executive Limo Service",
    company: "Limo Service Co.",
    role: "Transport Website",
    projectTitle: "Executive Limo Service",
    period: "via Fiverr",
    review:
      "Our corporate transport website looks premium and professional. Zeeshan nailed the booking-focused layout and the overall corporate feel. Highly satisfied!",
  },
  {
    image: uk1,
    label: "UK Removal Company",
    company: "UK Removals Ltd.",
    role: "Service Business Website",
    projectTitle: "UK Removal Company",
    period: "via Fiverr",
    review:
      "Zeeshan built a fantastic service website optimized for SEO and speed. Our Google rankings improved noticeably within weeks of launch. Excellent work!",
  },
  {
    image: creative1,
    label: "Creative Agency",
    company: "Creative Agency",
    role: "Agency Website",
    projectTitle: "Creative Agency Website",
    period: "via Fiverr",
    review:
      "Zeeshan created a stunning WordPress agency site that perfectly showcases our services and branding. The design is bold, modern, and exactly what we envisioned.",
  },
  {
    image: shopstoreuk,
    label: "Shed Store UK",
    company: "Outdoor Buildings UK",
    role: "WooCommerce Store",
    projectTitle: "WooCommerce Shed Store",
    period: "via Fiverr",
    review:
      "Zeeshan set up a brilliant UK WooCommerce store for our outdoor buildings. The product pages are clean, and customers love the shopping experience.",
  },
  {
    image: autoparts,
    label: "Auto Store",
    company: "Auto Parts Store",
    role: "WooCommerce Store",
    projectTitle: "WooCommerce Auto Store",
    period: "via Fiverr",
    review:
      "Our automotive eCommerce platform runs flawlessly thanks to Zeeshan. Optimized product pages and a smooth checkout flow have boosted our conversion rates.",
  },
  {
    image: bedbrand,
    label: "Bed Brand",
    company: "Bedding Brand",
    role: "Shopify Store",
    projectTitle: "Shopify Bed Brand",
    period: "via Fiverr",
    review:
      "Zeeshan built our Shopify store beautifully, capturing the essence of our bedding brand. Clean layout, fast load times, and a seamless buying experience.",
  },
  {
    image: fashionstore,
    label: "Fashion Store",
    company: "Fashion Brand",
    role: "Shopify Store",
    projectTitle: "Shopify Fashion Store",
    period: "via Fiverr",
    review:
      "Zeeshan delivered a modern Shopify store with a clean UI that perfectly represents our fashion brand. Customer feedback has been overwhelmingly positive.",
  },
  {
    image: petBrand,
    label: "Pet Brand",
    company: "Pet Products Brand",
    role: "Shopify Store",
    projectTitle: "Shopify Pet Brand",
    period: "via Fiverr",
    review:
      "Zeeshan designed a wonderful Shopify store for our niche pet brand. The design is charming, on-brand, and our sales have increased since launch. Highly recommended!",
  },
  {
    image: flowerdelivery,
    label: "Flower Delivery",
    company: "Flower Delivery Co.",
    role: "Shopify Store",
    projectTitle: "Flower Delivery Store",
    period: "via Fiverr",
    review:
      "Zeeshan created an elegant Shopify flower delivery store that truly captures the beauty of our products. The design is graceful and drives excellent conversions.",
  },
  {
    image: perfume,
    label: "Perfume Brand",
    company: "Fragrance House",
    role: "Shopify Store",
    projectTitle: "Perfume Brand Store",
    period: "via Fiverr",
    review:
      "Zeeshan built a premium Shopify fragrance store that exudes luxury. The design matches our brand identity perfectly and has elevated our online presence tremendously.",
  },
  {
    image: enfieldClinic,
    label: "Custom Clinic",
    company: "Healthcare Platform",
    role: "Custom Web Platform",
    projectTitle: "Custom Clinic Platform",
    period: "via Fiverr",
    review:
      "Zeeshan developed a fully custom-built healthcare platform tailored to our clinic's needs. Robust, secure, and easy to manage. A truly professional delivery!",
  },
  {
    image: webflow,
    label: "Webflow Agency",
    company: "Digital Agency",
    role: "Webflow Website",
    projectTitle: "Webflow Agency Site",
    period: "via Fiverr",
    review:
      "Zeeshan built an impressive Webflow agency site that wows our visitors. Smooth animations, clean layout, and outstanding attention to detail throughout the project.",
  },
];

const Testimonial = () => {
  const [dotActive, setDocActive] = useState(0);
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    beforeChange: (prev, next) => {
      setDocActive(next);
    },
    appendDots: (dots) => (
      <div style={{ borderRadius: "10px", padding: "10px" }}>
        <ul
          style={{
            display: "flex",
            gap: "15px",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
          {dots}
        </ul>
      </div>
    ),
    customPaging: (i) => (
      <div
        style={
          i === dotActive
            ? {
                width: "12px",
                height: "12px",
                color: "blue",
                background: "#ff014f",
                borderRadius: "50%",
                cursor: "pointer",
              }
            : {
                width: "12px",
                height: "12px",
                color: "blue",
                background: "gray",
                borderRadius: "50%",
                cursor: "pointer",
              }
        }
      ></div>
    ),
  };

  return (
    <section
      id="testimonial"
      className="w-full py-20 border-b-[1px] border-b-black"
    >
      <div className="flex justify-center items-center text-center">
        <Title title="WHAT CLIENTS SAY" des="Testimonial" />
      </div>
      <div className="max-w-6xl mx-auto">
        <Slider {...settings}>
          {projects.map((project, index) => (
            <div key={index} className="w-full">
              <div className="w-full h-auto flex flex-col lgl:flex-row justify-between">
                {/* Left Card - Icon + Info */}
                <div className="w-full lgl:w-[35%] h-full bg-gradient-to-r from-[#1e2024] to-[#23272b] p-8 rounded-lg shadow-shadowOne flex flex-col md:flex-row lgl:flex-col gap-8 justify-center md:justify-start lgl:justify-center">
                  <img
                    className="h-72 md:h-32 lgl:h-72 rounded-lg object-cover"
                    src={project.image}
                    alt={project.projectTitle}
                  />
                  <div className="w-full flex flex-col justify-end">
                    <p className="text-xs uppercase text-designColor tracking-wide mb-2">
                      {project.label}
                    </p>
                    <h3 className="text-2xl font-bold">{project.company}</h3>
                    <p className="text-base tracking-wide text-gray-500">
                      {project.role}
                    </p>
                  </div>
                </div>

                {/* Right Card - Review */}
                <div className="w-full lgl:w-[60%] h-full flex flex-col justify-between">
                  <img className="w-20 lgl:w-32" src={quote} alt="quote" />
                  <div className="w-full h-[70%] py-10 bg-gradient-to-r from-[#1e2024] to-[#23272b] rounded-lg shadow-shadowOne p-4 lgl:p-8 flex flex-col justify-center gap-4 lgl:gap-8">
                    <div className="flex flex-col justify-between lgl:items-center py-6 border-b-2 border-b-gray-900">
                      <div>
                        <h3 className="text-xl lgl:text-2xl font-medium tracking-wide">
                          {project.projectTitle}
                        </h3>
                        <p className="text-base text-gray-400 mt-3">
                          {project.period}
                        </p>
                      </div>
                      <div className="text-yellow-500 flex gap-1 mt-2">
                        <RiStarFill />
                        <RiStarFill />
                        <RiStarFill />
                        <RiStarFill />
                        <RiStarFill />
                      </div>
                    </div>
                    <p className="text-base font-titleFont text-gray-400 font-medium tracking-wide leading-6">
                      {project.review}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Testimonial;