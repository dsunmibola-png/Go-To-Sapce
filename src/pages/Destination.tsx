import React, { useState } from "react";

/*
  ✅ Framer Motion
*/
import { motion, AnimatePresence } from "framer-motion";

import data from "../data/data.json";

const Destination: React.FC = () => {
  /*
    ✅ Track:
    - selected slide
    - slide direction
  */
  const [[selected, direction], setSelected] = useState([0, 0]);

  /*
    Current destination
  */
  const destination = data.destinations[selected];

  /*
    ✅ UPDATED ANIMATION

    Using "100vw" makes the slide
    fully enter/exit from screen edges

    Right edge -> Left edge
    Left edge -> Right edge
  */
  const slideVariants = {
    /*
      New slide enters from outside screen
    */
    enter: (direction: number) => ({
      x: direction > 0 ? "100vw" : "-100vw",
      opacity: 0,
      position: "absolute" as const,
      width: "100%",
    }),

    /*
      Slide centered
    */
    center: {
      x: 0,
      opacity: 1,
      position: "relative" as const,
      width: "100%",
    },

    /*
      Old slide exits outside screen
    */
    exit: (direction: number) => ({
      x: direction > 0 ? "-100vw" : "100vw",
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

        bg-[url(/assets/destination/background-destination-mobile.jpg)]
        md:bg-[url(/assets/destination/background-destination-tablet.jpg)]
        lg:bg-[url(/assets/destination/background-destination-desktop.jpg)]
      "
    >
      <section className="max-w-7xl mx-auto flex flex-col gap-16 lg:gap-24">
        {/* Heading */}
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="text-center lg:text-left">
            <p className="text-sm uppercase tracking-[2.7px] text-gray-400 mb-6">
              <span className="font-bold">01</span> PICK YOUR DESTINATION
            </p>
          </div>
        </div>

        {/* 
          ✅ IMPORTANT:
          Relative wrapper for absolute sliding
        */}
        <div className="relative min-h-175 overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              /*
                ✅ Key triggers animation
              */
              key={selected}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              /*
                ✅ Smooth edge-to-edge slide
              */
              transition={{
                x: {
                  type: "spring",
                  stiffness: 70,
                  damping: 18,
                },
                opacity: {
                  duration: 0.35,
                },
              }}
              className="
                flex flex-col lg:flex-row
                items-center justify-between
                gap-20
              "
            >
              {/* Planet Image */}
              <img
                src={destination.images.png}
                alt={destination.name}
                className="
                  w-52
                  md:w-80
                  lg:w-112.5
                  planet-animation
                "
              />

              {/* Content */}
              <div className="max-w-lg text-center lg:text-left">
                {/* Destination Tabs */}
                <div className="flex gap-8 justify-center lg:justify-start mb-8">
                  {data.destinations.map((item, index) => (
                    <button
                      key={item.name}
                      /*
                        ✅ Detect direction
                      */
                      onClick={() =>
                        setSelected([index, index > selected ? 1 : -1])
                      }
                      className={`
                        pb-2
                        tracking-[2px]
                        transition-all duration-300

                        ${
                          selected === index
                            ? "border-b-2 border-white text-white"
                            : "text-gray-400 hover:text-white"
                        }
                      `}
                    >
                      {item.name.toUpperCase()}
                    </button>
                  ))}
                </div>

                {/* Destination Name */}
                <h1
                  className="
                    text-7xl
                    mb-6
                    text-white
                    animate__animated
                    animate__bounce
                    animate__infinite
                    animate__slow
                  "
                >
                  {destination.name.toUpperCase()}
                </h1>

                {/* Description */}
                <p className="text-gray-300 leading-8 mb-10">
                  {destination.description}
                </p>

                {/* Stats */}
                <div
                  className="
                    border-t border-gray-600
                    pt-8
                    flex flex-col md:flex-row
                    gap-10
                  "
                >
                  <div>
                    <p className="text-sm tracking-[3px] text-gray-400">
                      AVG. DISTANCE
                    </p>

                    <h2 className="text-3xl text-white">
                      {destination.distance}
                    </h2>
                  </div>

                  <div>
                    <p className="text-sm tracking-[3px] text-gray-400">
                      EST. TRAVEL TIME
                    </p>

                    <h2 className="text-3xl text-white">
                      {destination.travel}
                    </h2>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
};

export default Destination;