import React, { useState, useEffect, useRef } from "react";
import logo from "../assets/logo.png";
import flag from "../assets/india-flag.png";
import iconLogin from "../assets/01.png";
import iconHelp from "../assets/02.png";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < lastScrollY.current) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setVisible(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm
        transform transition-transform duration-300 ease-out
        ${visible ? "translate-y-0" : "-translate-y-full"}`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between h-18.75 px-6">
          <div className="flex items-center gap-10">
            <img src={logo} alt="logo" className="h-13.75 w-auto" />

            <nav className="hidden md:flex items-center gap-8 label-sm">
              <a className="text-pink-600 font-semibold cursor-pointer">
                SURVEY
              </a>
              <a className="text-gray-700 cursor-pointer">POLLS</a>
              <a className="text-gray-700 cursor-pointer">POLL SUMMARY</a>
              <a className="text-gray-700 cursor-pointer">REWARDS</a>
              <a className="text-gray-700 cursor-pointer">REFERRALS</a>
              <a className="text-gray-700 cursor-pointer">BLOG</a>
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-2 cursor-pointer">
              <img src={iconLogin} alt="login" className="h-8 w-8 rounded-full" />
              <span className="label-sm text-gray-800">Login</span>
            </div>

            <div className="flex items-center gap-2 cursor-pointer">
              <img src={iconHelp} alt="help" className="h-8 w-8 rounded-full" />
              <span className="label-sm text-gray-800">Help</span>
            </div>

            <div className="flex items-center gap-2 cursor-pointer">
              <img src={flag} alt="flag" className="h-5 w-7 rounded-sm shadow" />
              <span className="label-sm text-gray-800">English</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-gray-600"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded hover:bg-gray-100"
            >
              {open ? (
                <svg
                  className="h-6 w-6 text-gray-700"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                >
                  <path strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6 text-gray-700"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                >
                  <path strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div
          className={`md:hidden bg-white border-t ${
            open ? "block py-4" : "hidden"
          }`}
        >
          <nav className="flex flex-col gap-4 px-6 label-sm">
            <a className="text-pink-600 font-semibold">SURVEY</a>
            <a className="text-gray-700">POLLS</a>
            <a className="text-gray-700">POLL SUMMARY</a>
            <a className="text-gray-700">REWARDS</a>
            <a className="text-gray-700">REFERRALS</a>
            <a className="text-gray-700">BLOG</a>
          </nav>
        </div>
      </header>

      <div className="h-18.75" />
    </>
  );
}
