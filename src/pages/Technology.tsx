import React, { useState } from "react";

import data from "../data/data.json";
import type { Technology as TechnologyType } from "../typescript/planet";

/*
  Framer Motion
*/
import { motion, AnimatePresence } from "framer-motion";

const Technology: React.FC = () => {
  /*
    UPDATED:
    Track:
    - active slide index
    - animation direction

    direction:
    1  => next slide
    -1 => previous slide
  */
  const [[activeIndex, direction], setActiveIndex] = useState([0, 0]);

  /*
    Current active technology
  */
  const technology = data.technology[activeIndex] as TechnologyType;

  /*
     UPDATED:
    Handle button click
    Also determines animation direction
  */
  const handleButtonClick = (index: number) => {
    setActiveIndex([
      index,

      /*
        Determine if user clicked:
        - next slide
        - previous slide
      */
      index > activeIndex ? 1 : -1,
    ]);
  };

  /*
  UPDATED:
    Dynamic slide variants

    NEXT:
    - enters from bottom
    - exits through top

    PREVIOUS:
    - enters from top
    - exits through bottom
  */
  const slideVariants = {
    /*
    
      Dynamic enter animation
    */
    enter: (direction: number) => ({
      /*
        NEXT => from bottom
        PREVIOUS => from top
      */
      y: direction > 0 ? "100vh" : "-100vh",

      opacity: 0,
      position: "absolute" as const,
      width: "100%",
    }),

    /*
      Active slide
    */
    center: {
      y: 0,
      opacity: 1,
      position: "relative" as const,
      width: "100%",
    },

    /*
      Dynamic exit animation
    */
    exit: (direction: number) => ({
      /*
        NEXT => exit to top
        PREVIOUS => exit to bottom
      */
      y: direction > 0 ? "-100vh" : "100vh",

      opacity: 0,
      position: "absolute" as const,
      width: "100%",
    }),
  };

  return (
    <main
      className="
        min-h-screen
        overflow-hidden

        bg-cover
        bg-center
        bg-no-repeat
        px-6
        pt-40

        bg-[url('/assets/technology/background-technology-mobile.jpg')]
        md:bg-[url('/assets/technology/background-technology-tablet.jpg')]
        lg:bg-[url('/assets/technology/background-technology-desktop.jpg')]
      "
    >
      <section className="max-w-7xl mx-auto flex flex-col gap-16 lg:gap-24">
        {/* Heading */}
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="text-center lg:text-left">
            <p className="text-sm uppercase tracking-[2.7px] text-gray-400 mb-6">
              <span className="font-bold">03</span> SPACE LAUNCH 101
            </p>
          </div>
        </div>

        {/*
          IMPORTANT

          relative:
          Needed because animated slides use
          absolute positioning

          overflow-hidden:
          Prevents slides from showing outside screen
        */}
        <div className="relative overflow-hidden min-h-175">
          {/*
            AnimatePresence

            mode="wait":
            waits for old slide to finish
            before new slide enters
          */}
          <AnimatePresence mode="wait">
            <motion.div
              /*
                IMPORTANT:
                Changing key tells Framer Motion
                this is a new slide
              */
              key={activeIndex}
              /*
                Pass variants
              */
              variants={slideVariants}
              /*
              
                Pass direction into variants
              */
              custom={direction}
              /*
                Initial animation
              */
              initial="enter"
              /*
                Active animation
              */
              animate="center"
              /*
                Exit animation
              */
              exit="exit"
              /*
                Smooth transition
              */
              transition={{
                y: {
                  type: "spring",
                  stiffness: 70,
                  damping: 18,
                },
                opacity: {
                  duration: 0.35,
                },
              }}
              className="
                flex
                flex-col-reverse
                lg:flex-row
                lg:items-center
                lg:gap-20
                w-full
              "
            >
              {/* LEFT SIDE */}
              <div className="w-full lg:w-auto flex flex-col lg:flex-row items-center lg:items-start gap-10">
                {/* DESKTOP BUTTONS */}
                <div className="hidden lg:flex flex-col gap-4">
                  {data.technology.map((item, index) => (
                    <button
                      key={item.name}
                      type="button"
                      /*
                       CLICK HANDLER
                      */
                      onClick={() => handleButtonClick(index)}
                      className={`
                        w-16
                        h-16
                        rounded-full
                        text-xl
                        transition-colors
                        duration-200

                        ${
                          index === activeIndex
                            ? "bg-white text-black"
                            : "border border-white text-white bg-transparent"
                        }
                      `}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                {/* TEXT CONTENT */}
                <div className="text-center lg:text-left max-w-lg">
                  <p className="tracking-[3px] text-gray-400 mb-4">
                    THE TERMINOLOGY…
                  </p>

                  <h1
                    className="
                      text-5xl
                      mb-6
                      text-white
                    "
                  >
                    {technology.name.toUpperCase()}
                  </h1>

                  <p className="text-gray-300 leading-8">
                    {technology.description}
                  </p>
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="flex flex-col items-center gap-10 w-full lg:w-125">
                {/* IMAGE */}
                <picture className="w-full">
                  <source
                    media="(min-width:1024px)"
                    srcSet={technology.images.portrait}
                  />

                  <img
                    src={technology.images.landscape}
                    alt={technology.name}
                    className="w-full"
                  />
                </picture>

                {/* MOBILE BUTTONS */}
                <div className="flex lg:hidden gap-4">
                  {data.technology.map((item, index) => (
                    <button
                      key={item.name}
                      type="button"
                      /*
                      CLICK HANDLER
                      */
                      onClick={() => handleButtonClick(index)}
                      className={`
                        w-16
                        h-16
                        rounded-full
                        text-xl
                        transition-colors
                        duration-200

                        ${
                          index === activeIndex
                            ? "bg-white text-black"
                            : "border border-white text-white bg-transparent"
                        }
                      `}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
};

export default Technology;