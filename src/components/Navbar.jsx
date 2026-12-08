import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { styles } from "../styles";
import { navLinks } from "../constants";
import { logo, menu, close } from "../assets";
import dp from "../assets/avatar-photo-light.svg";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  // Bumped on every click so the avatar animation restarts each time.
  const [avatarClicks, setAvatarClicks] = useState(0);

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-5 fixed top-0 z-20 bg-primary/80 backdrop-blur-md transition-colors`}
    >
      <div className="flex w-full justify-between items-center mx-auto max-w-7xl">
        <Link
          to="/"
          className="group flex items-center gap-2"
          onClick={() => {
            setActive("");
            setAvatarClicks((n) => n + 1);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <span className="relative inline-flex w-9 h-9">
            {avatarClicks > 0 && (
              <span key={`ripple-${avatarClicks}`} aria-hidden="true">
                <span className="avatar-ripple" />
                <span className="avatar-ripple avatar-ripple--late" />
              </span>
            )}
            <img
              key={`avatar-${avatarClicks}`}
              src={dp}
              alt="Engr Usama Ahmed"
              className={`relative w-9 h-9 object-contain rounded-full ring-2 ring-transparent transition-[box-shadow,transform] duration-300 group-hover:ring-[#915EFF] group-hover:scale-110 ${
                avatarClicks > 0 ? "avatar-pop" : ""
              }`}
            />
          </span>
          <p className="text-white text-[18px] font-bold cursor-pointer flex transition-colors duration-300 group-hover:text-[#915EFF]">
            Engr Usama Ahmed
          </p>
        </Link>
        <div className="hidden sm:flex items-center gap-8">
        <ul className="list-none flex flex-row gap-10">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                active === link.title ? "text-white" : "text-secondary"
              } hover:text-white text-[18px] font-medium cursor-pointer`}
              onClick={() => setActive(link.title)}
            >
              <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
        </div>

        <div className="sm:hidden flex flex-1 justify-end items-center gap-3">
          <ThemeToggle />
          <img
            src={toggle ? close : menu}
            alt="menu"
            className="w-[28px] h-[28px] object-contain cursor-pointer theme-invert"
            onClick={() => setToggle(!toggle)}
          />

          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 bg-tertiary border border-[#915EFF]/30 shadow-card absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}
          >
            <ul className="list-none flex justify-end items-start flex-1 flex-col gap-4">
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`font-poppins font-medium cursor-pointer text-[16px] ${
                    active === nav.title ? "text-white" : "text-secondary"
                  }`}
                  onClick={() => {
                    setToggle(!toggle);
                    setActive(nav.title);
                  }}
                >
                  <a href={`#${nav.id}`}>{nav.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
