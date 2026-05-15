import React, { useEffect, useState } from "react";
import data from "../data/data.json";
import type { Crew as CrewType } from "../typescript/planet";

/*
   Framer Motion
*/
import { motion, AnimatePresence } from "framer-motion";

const Crew: React.FC = () => {
  /*
    Track:
    - current active slide
    - slide direction
  */
  const [[activeIndex, direction], setActiveIndex] = useState([0, 0]);

  const [crew, setCrew] = useState<CrewType[]>([]);

  useEffect(() => {
    setCrew(data.crew as CrewType[]);
  }, []);

  /*
    Current active crew
  */
  const activeCrew = crew[activeIndex] ?? (data.crew[0] as CrewType);

  /*
     NEW:
    Handle dot click with direction
  */
  const handleDotClick = (index: number) => {
    setActiveIndex([index, index > activeIndex ? 1 : -1]);
  };

  /*
     NEW:
    Full screen edge-to-edge slide animation
  */
  const slideVariants = {
    /*
      New slide enters
    */
    enter: (direction: number) => ({
      x: direction > 0 ? "100vw" : "-100vw",
      opacity: 0,
      position: "absolute" as const,
      width: "100%",
    }),

    /*
      Active slide
    */
    center: {
      x: 0,
      opacity: 1,
      position: "relative" as const,
      width: "100%",
    },

    /*
      Old slide exits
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

        bg-[url('/assets/crew/background-crew-mobile.jpg')]
        md:bg-[url('/assets/crew/background-crew-tablet.jpg')]
        lg:bg-[url('/assets/crew/background-crew-desktop.jpg')]
      "
    >
      <section className="max-w-7xl mx-auto flex flex-col gap-16 lg:gap-24">
        {/* Heading */}
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="text-center lg:text-left">
            <p className="text-sm uppercase tracking-[2.7px] text-gray-400 mb-6">
              <span className="font-bold">02</span> MEET YOUR CREW
            </p>
          </div>
        </div>

        {/* 
           Relative wrapper needed for sliding
        */}
        <div className="relative min-h-175 overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              /*
                 Key triggers animation
              */
              key={activeIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              /*
                 Smooth slide animation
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
                lg:grid
                lg:grid-cols-[1fr_auto]
                lg:items-center
                lg:gap-20
              "
            >
              {/* MOBILE + TABLET LAYOUT */}
              <div className="lg:hidden flex flex-col items-center gap-8 text-center">
                <div className="max-w-xl">
                  <h2 className="text-3xl text-gray-400 mb-4">
                    {activeCrew.role.toUpperCase()}
                  </h2>

                  <h1
                    className="
                      text-5xl
                      mb-6
                      text-white
                      animate__animated
                      animate__lightSpeedInLeft
                      animate__infinite
                      animate__slower
                    "
                  >
                    {activeCrew.name.toUpperCase()}
                  </h1>

                  <p className="text-gray-300 leading-8">{activeCrew.bio}</p>
                </div>

                {/* Dots */}
                <div className="flex justify-center gap-4">
                  {data.crew.map((_, dotIndex) => (
                    <button
                      key={dotIndex}
                      type="button"
                      aria-label={`View ${data.crew[dotIndex].name}`}
                      onClick={() => handleDotClick(dotIndex)}
                      className={`
                        w-3
                        h-3
                        rounded-full
                        transition-colors
                        duration-200

                        ${dotIndex === activeIndex ? "bg-white" : "bg-white/30"}
                      `}
                    />
                  ))}
                </div>

                {/* Image */}
                <img
                  src={activeCrew.images.png}
                  alt={activeCrew.name}
                  className="w-full object-contain"
                  style={{ maxWidth: 300 }}
                />
              </div>

              {/* DESKTOP TEXT */}
              <div className="hidden lg:block">
                <div className="max-w-xl">
                  <h2 className="text-3xl text-gray-400 mb-4">
                    {activeCrew.role.toUpperCase()}
                  </h2>

                  <h1
                    className="
                      text-6xl
                      mb-8
                      text-white
                      animate__animated
                      animate__lightSpeedInLeft
                      animate__infinite
                      animate__slower
                    "
                  >
                    {activeCrew.name.toUpperCase()}
                  </h1>

                  <p className="text-gray-300 leading-8 mb-10">
                    {activeCrew.bio}
                  </p>

                  {/* Dots */}
                  <div className="flex gap-4">
                    {data.crew.map((_, dotIndex) => (
                      <button
                        key={dotIndex}
                        type="button"
                        aria-label={`View ${data.crew[dotIndex].name}`}
                        onClick={() => handleDotClick(dotIndex)}
                        className={`
                          w-3
                          h-3
                          rounded-full
                          transition-colors
                          duration-200

                          ${
                            dotIndex === activeIndex
                              ? "bg-white"
                              : "bg-white/30"
                          }
                        `}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* DESKTOP IMAGE */}
              <div className="hidden lg:flex justify-end">
                <img
                  src={activeCrew.images.png}
                  alt={activeCrew.name}
                  className="w-auto object-contain"
                  style={{ height: 500 }}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
};

export default Crew;