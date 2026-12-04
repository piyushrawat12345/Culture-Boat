
import React from "react";
import { SlAnchor } from "react-icons/sl";
import { GiBoilingBubbles, GiLighthouse } from "react-icons/gi";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";


const About = () => {

  const steps = [
  {
    num: "01",
    title: "Decode the Brand",
    text: "Brand positioning & strategy that defines who the brand is and who it speaks to.",
  },
  {
    num: "02",
    title: "Shape the Identity",
    text: "Brand identity, visual vocabulary and tone of voice that carry the story consistently.",
  },
  {
    num: "03",
    title: "Create Across Channels",
    text: "Print & digital design from one brand system.",
  },
  {
    num : "04",
    title: "Ampify And Grow",
    text : "Content Creation & Management Influencer Collaboration And Creative Consultancy To Build Retention."
  }
];

  return (
    <section className="relative min-h-screen overflow-hidden px-[4.5%] py-14 text-[#f5e8c8] bg-[radial-gradient(ellipse_at_50%_45%,#285ba0_0%,#173c76_45%,#071c3c_100%)]">

      <svg className="absolute">
        <filter id="text-wave">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015 0.04"
            numOctaves="2"
            seed="2"
          >
            <animate
              attributeName="baseFrequency"
              values="0.015 0.04; 0.03 0.02; 0.015 0.04"
              dur="15s"
              repeatCount="indefinite"
            />
          </feTurbulence>

          <feDisplacementMap
            in="SourceGraphic"
            scale="6"
          />
        </filter>
      </svg>
      
      {/* Decorative icons */}
      <div className="mb-16 flex items-center gap-9 text-3xl text-[#c6d2e3]">
        <span className = "wave-icon"><SlAnchor /></span>
        <span className = "wave-icon"><GiBoilingBubbles /></span>
        <span className = "wave-icon"><GiLighthouse /></span>

        <button
            type="button"
            aria-label="Open menu"
            className="text-3xl hover:text-[#f5dfb5] transition ml-290"
          >
            ☰ 
          </button>
      </div>

      {/* Who are we */}
      <div className="mb-16 wave-icon">

        <div className="flex items-center gap-3 font- text-xs font-semibold tracking-[4px] text-[#d6d9dd] pl-10">
          <span className="h-[1px] w-10 bg-[#d6d9dd]"></span>
          WHO ARE WE
        </div>

        <h1 className="mt-9 font-['Bebas_Neue'] text-4xl font-semibold pl-10">
          EVERYBODY LOVES A GOOD STORY AND
          WE LOVE TO BUILD THEM.
        </h1>

      </div>

      {/* Our studio */}
      <div className="mb-20 grid grid-cols-1 items-start gap-7 md:grid-cols-[20%_80%] wave-icon">

        <div className="text-xs font-semibold tracking-[4px] pl-10">
          OUR STUDIO
        </div>

        <h2 className="text-4xl font-semibold tracking-wide">
          WE'RE A CREATIVE STUDIO THAT
          SPECIALIZES IN BRAND STRATEGY AND
          DIGITAL CREATION, WHO ENJOY A CLOSE
          WORKING RELATIONSHIP WITH EACH OF
          OUR CLIENTS AND ENGAGING IN
          MEANINGFUL DIGITAL EXPERIENCES.
        </h2>

      </div>

      {/* Behind the scenes */}
      <div className="mt-12">

        <div className="font-['Oswald'] text-xs font-semibold tracking-[4px] text-[#d6d9dd] wave-icon pb-5">
          BEHIND THE SCENES
        </div>

        <div className="w-full flex flex-row gap-3 ">
      <div className="w-1/2 flex flex-col gap-6">
        <img src="https://www.cultreboat.com/BTSimages/web/DSC02056.JPG.jpeg" alt="Picture 1" className = "w-180 h-110" />
        <img src="https://www.cultreboat.com/BTSimages/web/dsc00729.jpg" alt="Picture 2" className = "w-180 h-300"/>
      </div>

      <div className="w-190 h-300">
        <img src="https://www.cultreboat.com/BTSimages/web/lizpaul-dsc06414.jpg" alt="Picture 3" className = "object-cover" />
      </div>
    </div>


<div className="text-[#202020] py-13">

  {/* Small Heading */}
  <div className="inline font-['Oswald'] text-xs font-semibold tracking-[4px] text-[#d6d9dd] wave-icon pb-7">
          OUR PEOPLE
        </div>

  {/* Team Categories */}
  <div className="my-8 text-[#d6d9dd] inline pl-40 ">
    <span className="border border-white rounded-full px-4 py-2 text-[11px] font-bold mr-2.5">
      MARKETERS
    </span>

    <span className="border border-white rounded-full px-4 py-2 text-[11px] font-bold mr-2.5">
      COPYWRITERS
    </span>

    <span className="border border-white rounded-full px-4 py-2 text-[11px] font-bold mr-2.5">
      THINKERS
    </span>

    <span className="border border-white rounded-full px-4 py-2 text-[11px] font-bold mr-2.5">
      SOCIAL MEDIA ENTHUSIASTS
    </span>

    <span className="border border-white rounded-full px-4 py-2 text-[11px] font-bold mr-2.5">
      VISUAL DESIGNERS
    </span>
  </div>

  {/* Main Heading */}
  <h1 className="text-2xl font-bold text-[#d6d9dd] wave-icon py-10 pl-70">
    WE'RE MARKETERS, COPYWRITERS,
    THINKERS, SOCIAL MEDIA ENTHUSIASTS,
    VISUAL DESIGNERS AND MOST
    IMPORTANTLY, COMMUNICATORS.
  </h1>

  {/* Statistics */}
  <div className="flex sm:gap-160 mt-10 wave-icon">

    <div>
      <h2 className="text-5xl font-bold text-white">
        10+
      </h2>
      <p className="text-xs tracking-[2px] mt-2 text-[#d6d9dd] wave-icon">
        YEARS
      </p>
    </div>

    <div>
      <h2 className="text-5xl font-bold text-white">
        50+
      </h2>
      <p className="text-xs tracking-[2px] mt-2 text-[#d6d9dd] wave-icon">
        BRANDS SERVED
      </p>
    </div>
  </div>
</div>

      </div>
    <div className="inline font-['Oswald'] text-xs font-semibold tracking-[4px] text-[#d6d9dd] wave-icon pb-7">
          HOW WE WORK
        </div>

         <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pt-5">

  {steps.map((item, index) => (
    <div key={index} className="pt-3 wave-icon uppercase">

      <span className="text-[#d6d9dd] text-sm">
        {item.num}
      </span>

      <h3 className="text-xl font-bold mt-5">
        {item.title}
      </h3>

      <p className="text-gray-500 mt-4 leading-5">
        {item.text}
      </p>

    </div>
  ))}

</div>
    
    <div className="flex items-center gap-6 pl-10 text-xs font-semibold tracking-[2px] text-[#d6d9dd]">

  <a href="#" className="hover:text-[#ff5733] transition-colors">
    FACEBOOK
  </a>

  <a href="#" className="hover:text-[#ff5733] transition-colors">
    INSTAGRAM
  </a>

  <a href="#" className="hover:text-[#ff5733] transition-colors">
    LINKEDIN
  </a>

</div>
    </section>
  );
};

export default About;
