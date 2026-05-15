import React, { useState } from "react";

// Import NavLink for page navigation
import { NavLink } from "react-router-dom";

// Import Dropdown component
import Dropdown from "./Dropdown";

const Navbar: React.FC = () => {
  // State for mobile dropdown menu
  const [open, setOpen] = useState(false);

  return (
    // Header wrapper
    <header className="absolute top-0 left-0 z-50 w-full">
      {/* 
         max-width container + mx-auto
        This prevents navbar from stretching endlessly
        on large or zoomed-out screens
      */}
      <div className="max-w-360 mx-auto w-full">
        {/* Navbar */}
        <nav className="flex items-center justify-between p-6 lg:px-12">
          {/* Logo + line wrapper */}
          <div className="flex items-center w-full">
            {/* Logo */}
            <img
              src="/assets/shared/logo.svg"
              alt="logo"
              className="w-10 h-10 shrink-0"
            />

            {/*
            flex-1 instead of fixed huge width
              Prevents line from pushing navbar outward
            */}
            <div className="hidden lg:block h-px flex-1 bg-white/30 ml-10"></div>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setOpen(true)}>
            <img src="/assets/shared/icon-hamburger.svg" alt="menu" />
          </button>

          {/* Desktop Navigation */}
          <div
            className="
              hidden md:flex items-center gap-10
              bg-white/10 backdrop-blur-lg
              px-10 h-24
              shrink-0
            "
          >
            {/* HOME */}
            <NavLink
              to="/"
              className={({ isActive }) =>
                `
                h-full flex items-center gap-1
                text-white font-thin tracking-widest
                border-b-4 transition-all duration-300
                
                ${
                  isActive
                    ? "border-white"
                    : "border-transparent hover:border-gray-400"
                }
                `
              }
            >
              <span className="font-bold">00</span>
              HOME
            </NavLink>

            {/* DESTINATION */}
            <NavLink
              to="/destination"
              className={({ isActive }) =>
                `
                h-full flex items-center gap-1
                text-white font-thin tracking-widest
                border-b-4 transition-all duration-300
                
                ${
                  isActive
                    ? "border-white"
                    : "border-transparent hover:border-gray-400"
                }
                `
              }
            >
              <span className="font-bold">01</span>
              DESTINATION
            </NavLink>

            {/* CREW */}
            <NavLink
              to="/crew"
              className={({ isActive }) =>
                `
                h-full flex items-center gap-1
                text-white font-thin tracking-widest
                border-b-4 transition-all duration-300
                
                ${
                  isActive
                    ? "border-white"
                    : "border-transparent hover:border-gray-400"
                }
                `
              }
            >
              <span className="font-bold">02</span>
              CREW
            </NavLink>

            {/* TECHNOLOGY */}
            <NavLink
              to="/technology"
              className={({ isActive }) =>
                `
                h-full flex items-center gap-1
                text-white font-thin tracking-widest
                border-b-4 transition-all duration-300
                
                ${
                  isActive
                    ? "border-white"
                    : "border-transparent hover:border-gray-400"
                }
                `
              }
            >
              <span className="font-bold">03</span>
              TECHNOLOGY
            </NavLink>
          </div>
        </nav>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setOpen(false)}
        >
          {/* Clicking outside closes dropdown */}
          <Dropdown setOpen={setOpen} />
        </div>
      )}
    </header>
  );
};

export default Navbar;