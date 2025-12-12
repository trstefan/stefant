"use client";
import { motion, easeInOut } from "framer-motion";

const services = [
  {
    title: "Web Design",
    description: [
      "Clean, intentional web design that looks good and works better.",
      "Design intuitive interfaces in Figma",
      "Focus on user journeys that make sense",
      "Responsive design that works seamlessly across all devices",
    ],
  },

  {
    title: "Web Development",
    description: [
      "I build high-performance, premium websites that scale.",
      "Custom sites and Webflow builds",
      "Animations with GSAP and Framer Motion",
      "CMS solutions so you can edit your own content with ease.",
    ],
  },
];

export const Services = () => {
  const titleVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.02,
      },
    },
  };

  const letterVariants = {
    hidden: { y: "50%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: easeInOut,
      },
    },
  };

  return (
    <div className="relative w-full h-full section-padding" id="services">
      <h3 className="eyebrow eyebrow-light">Services</h3>
      <div className="flex flex-col gap-10 lg:gap-20 w-full">
        {services.map((service, serviceIndex) => (
          <div
            key={service.title}
            className="flex flex-col md:grid grid-cols-12 gap-5"
          >
            <motion.div
              className="text-[24px] leading-[110%] lg:text-[32px] col-span-5 overflow-hidden"
              variants={titleVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.8 }}
            >
              {[...service.title].map((char, idx) => (
                <motion.span
                  key={`${service.title}-${idx}`}
                  variants={letterVariants}
                  className="inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.div>
            <div className="col-start-7 col-span-6">
              <p>{service.description[0]}</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                {service.description.slice(1).map((desc, idx) => (
                  <li key={`${service.title}-desc-${idx}`}>{desc}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
