import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { styles } from "../styles";
import { navLinks } from "../constants";
import { close, menu } from "../assets";
import useDialog from "../hooks/useDialog";
import ThemeToggle from "./ThemeToggle";

// Native size of public/portrait.webp. The lightbox never scales past this.
const PORTRAIT_W = 640;
const PORTRAIT_H = 1000;
// The face sits in the top of the crop. The opening circle is centered here
// so it matches the navbar photo instead of the middle of the suit.
const FACE_Y = 0.24;

const PortraitDialog = ({ origin, onClose }) => {
  const dialogRef = useDialog(true, onClose);
  const reduce = useReducedMotion();

  const finalW = Math.min(
    window.innerWidth * 0.72,
    440,
    window.innerHeight * 0.78 * (PORTRAIT_W / PORTRAIT_H)
  );
  const finalH = finalW * (PORTRAIT_H / PORTRAIT_W);
  const faceOffsetY = (FACE_Y - 0.5) * finalH;
  const fromAvatar = {
    x: origin.left + origin.width / 2 - window.innerWidth / 2,
    y: origin.top + origin.height / 2 - window.innerHeight / 2 - faceOffsetY,
    scale: origin.width / finalW,
    clipPath: `circle(${finalW / 2}px at 50% ${FACE_Y * 100}%)`,
  };
  const shown = {
    x: 0,
    y: 0,
    scale: 1,
    clipPath: `circle(${Math.hypot(finalW, finalH)}px at 50% ${FACE_Y * 100}%)`,
    borderRadius: 28,
  };

  return createPortal(
    <motion.div
      ref={dialogRef}
      className="fixed inset-0 z-[100]"
      role="dialog"
      aria-modal="true"
      aria-label="Portrait of Engr Usama Ahmed"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.35 }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div
        className="absolute left-1/2 top-1/2"
        style={{ width: finalW, marginLeft: -finalW / 2, marginTop: -finalH / 2 }}
      >
        <motion.img
          src="/portrait.webp"
          alt="Engr Usama Ahmed"
          width={PORTRAIT_W}
          height={PORTRAIT_H}
          draggable={false}
          className="pointer-events-auto block w-full object-cover shadow-[0_24px_70px_rgba(0,0,0,0.55)] ring-2 ring-[#915EFF]"
          style={{ height: finalH, transformOrigin: `50% ${FACE_Y * 100}%`, borderRadius: 28 }}
          initial={reduce ? false : fromAvatar}
          animate={shown}
          exit={reduce ? undefined : fromAvatar}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 340, damping: 32 }}
          onClick={(event) => event.stopPropagation()}
        />
        <motion.p
          className="mt-4 text-center text-[16px] font-semibold text-[#f3f3f3]"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.25, delay: reduce ? 0 : 0.12 }}
        >
          Engr Usama Ahmed
        </motion.p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close portrait"
        data-autofocus
        className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full black-gradient text-[24px] leading-none text-[#fff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF]"
      >
        ×
      </button>
    </motion.div>,
    document.body
  );
};

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [portraitOpen, setPortraitOpen] = useState(false);
  const [portraitOrigin, setPortraitOrigin] = useState(null);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);
  const avatarRef = useRef(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll("[data-section]")].filter((section) =>
      navLinks.some((link) => link.id === section.getAttribute("data-section"))
    );
    const titleById = Object.fromEntries(navLinks.map((link) => [link.id, link.title]));
    const visible = new Map();

    const pick = () => {
      if (window.scrollY < 120) {
        setActive("");
        return;
      }
      let bestId = "";
      let bestRatio = 0;
      visible.forEach((ratio, id) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      });
      setActive(titleById[bestId] || "");
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible.set(
            entry.target.getAttribute("data-section"),
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        });
        pick();
      },
      { rootMargin: "-15% 0px -45% 0px", threshold: [0, 0.15, 0.4, 0.75] }
    );

    sections.forEach((section) => io.observe(section));
    window.addEventListener("scroll", pick, { passive: true });
    pick();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", pick);
    };
  }, []);

  useEffect(() => {
    if (!toggle) return undefined;
    const button = menuButtonRef.current;
    menuRef.current?.querySelector("a")?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") {
        setToggle(false);
        button?.focus();
      }
    };
    const onPointer = (event) => {
      if (menuRef.current?.contains(event.target) || button?.contains(event.target)) return;
      setToggle(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [toggle]);

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-5 fixed top-0 z-20 bg-primary/80 backdrop-blur-md transition-colors`}
    >
      <div className="flex w-full justify-between items-center mx-auto max-w-7xl">
        <div className="flex items-center gap-2">
          <button
            ref={avatarRef}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={portraitOpen}
            aria-label="View portrait of Engr Usama Ahmed"
            className="inline-flex h-9 w-9 cursor-zoom-in rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF]"
            onClick={() => {
              const rect = avatarRef.current?.getBoundingClientRect();
              if (!rect) return;
              setPortraitOrigin({
                left: rect.left,
                top: rect.top,
                width: rect.width,
                height: rect.height,
              });
              setPortraitOpen(true);
            }}
          >
            <img
              src="/avatar-close.webp"
              alt=""
              className="h-9 w-9 rounded-full object-cover object-[center_18%] ring-2 ring-transparent transition-[box-shadow,transform] duration-300 hover:scale-110 hover:ring-[#915EFF]"
            />
          </button>
          <Link
            to="/"
            className="group"
            onClick={() => {
              setActive("");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <p className="flex cursor-pointer text-[18px] font-bold text-white transition-colors duration-300 group-hover:text-[#915EFF]">
              Engr Usama Ahmed
            </p>
          </Link>
        </div>
        <div className="hidden lg:flex items-center gap-8">
        <ul className="list-none flex flex-row gap-8">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                active === link.title ? "text-white" : "text-secondary"
              } hover:text-white text-[18px] font-medium`}
            >
              <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
        </div>

        <div className="lg:hidden flex flex-1 justify-end items-center gap-3">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={toggle}
            aria-controls="mobile-nav"
            aria-label={toggle ? "Close menu" : "Open menu"}
            className="w-[28px] h-[28px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF] rounded-md"
            onClick={() => setToggle((open) => !open)}
          >
            <img
              src={toggle ? close : menu}
              alt=""
              className="w-[28px] h-[28px] object-contain theme-invert"
            />
          </button>

          <div
            ref={menuRef}
            id="mobile-nav"
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 bg-tertiary border border-[#915EFF]/30 shadow-card absolute top-20 right-0 mx-4 my-2 min-w-[180px] z-10 rounded-xl`}
          >
            <ul className="list-none flex justify-end items-start flex-1 flex-col gap-4">
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`font-poppins font-medium text-[16px] ${
                    active === nav.title ? "text-white" : "text-secondary"
                  }`}
                >
                  <a
                    href={`#${nav.id}`}
                    onClick={() => {
                      setToggle(false);
                      setActive(nav.title);
                    }}
                  >
                    {nav.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {portraitOpen && portraitOrigin && (
          <PortraitDialog
            origin={portraitOrigin}
            onClose={() => setPortraitOpen(false)}
          />
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
