import React from "react";
import { Link } from "react-router-dom"

const HomePage: React.FC = () => {
  return (
    <main
      className="
      min-h-screen
      bg-cover
      bg-center
      bg-no-repeat
      px-6
      pt-40

      bg-[url(/assets/home/background-home-mobile.jpg)]
      md:bg-[url(/assets/home/background-home-tablet.jpg)]
      lg:bg-[url(/assets/home/background-home-desktop.jpg)]
    "
    >
      <section className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-20 md:mt-70">
        <div className="text-center lg:text-left">
          <p className="tracking-[4px] text-gray-300 mb-6">
            SO, YOU WANT TO TRAVEL TO
          </p>

          <h1 className="text-8xl text-[#ffffff] md:text-9xl mb-6 typing-animation">
            SPACE
          </h1>

          <p className="max-w-md text-gray-300 leading-8">
            Let’s face it; if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the edge of it.
            Well sit back, and relax because we’ll give you a truly out of this
            world experience!
          </p>
        </div>

        <Link
          to="/destination"
          className="w-40 h-40 md:w-60 md:h-60 rounded-full bg-white text-black text-2xl font-bold transition-all duration-300 hover:ring-60 hover:ring-white/50 hover:ring-opacity-5 animate__animated animate__pulse animate__infinite animate__slow flex items-center justify-center"
        >
          EXPLORE
        </Link>
      </section>
    </main>
  );
};

export default HomePage;