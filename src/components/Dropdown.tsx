// Import NavLink for navigation links
import { NavLink } from "react-router-dom";

// Props type for Dropdown
interface Props {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

// Dropdown component
const Dropdown = ({ setOpen }: Props) => {
  return (
    // Mobile menu container that stays open when clicking inside
    <div
      className="fixed top-0 right-0 h-screen w-[70%] bg-white/10 backdrop-blur-2xl p-8 md:hidden"
      onClick={(event) => event.stopPropagation()}
    >
      {/* Prevent inner clicks from closing the overlay */}
      {/* Close button */}
      <div className="flex justify-end mb-20">
        <button onClick={() => setOpen(false)}>
          <img src="/assets/shared/icon-close.svg" alt="close" />
        </button>
      </div>

      {/* Navigation links */}
      <div className="flex flex-col gap-8">
        {/* Close the dropdown when a mobile navigation item is clicked */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `block cursor-pointer border-r-4 pr-4 text-white ${
              isActive ? "border-white" : "border-transparent"
            }`
          }
          onClick={() => setOpen(false)}
        >
          <span className="font-bold">00</span> HOME
        </NavLink>

        <NavLink
          to="/destination"
          className={({ isActive }) =>
            `block cursor-pointer border-r-4 pr-4 text-white ${
              isActive ? "border-white" : "border-transparent"
            }`
          }
          onClick={() => setOpen(false)}
        >
          <span className="font-bold">01</span> DESTINATION
        </NavLink>

        <NavLink
          to="/crew"
          className={({ isActive }) =>
            `block cursor-pointer border-r-4 pr-4 text-white ${
              isActive ? "border-white" : "border-transparent"
            }`
          }
          onClick={() => setOpen(false)}
        >
          <span className="font-bold">02</span> CREW
        </NavLink>

        <NavLink
          to="/technology"
          className={({ isActive }) =>
            `block cursor-pointer border-r-4 pr-4 text-white ${
              isActive ? "border-white" : "border-transparent"
            }`
          }
          onClick={() => setOpen(false)}
        >
          <span className="font-bold">03</span> TECHNOLOGY
        </NavLink>
      </div>
    </div>
  );
};

export default Dropdown;