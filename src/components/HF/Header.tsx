import React, { useState } from "react";
import { FiUser } from "react-icons/fi";
import { TbMenu4, TbMenu3 } from "react-icons/tb";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import DropdownMenu from "./DropdownMenu.tsx";
import routes from "../config/routes.ts";

const Header = () => {
  const [toggleMenu, setToggleMenu] = useState(false);

  const handleToggleMenu = () => {
    setToggleMenu((prev) => !prev);
  };

  const notify = () => toast("درحال انتقال به صفحه احراز هویت 🔒");

  return (
<div className="container fixed top-0 left-0 z-[100] text-white flex justify-between items-center py-4 pr-4 sm:pl-9 px-5 h-[80px] w-[80%] rounded-2xl shadow-lg backdrop-blur-md bg-[var(--twocolor)]/60 shadow-black/20 m-0">

      {/* Hamburger icon */}
      {toggleMenu ? (
        <TbMenu3
          onClick={handleToggleMenu}
          className="text-3xl cursor-pointer lg:hidden block"
        />
      ) : (
        <TbMenu4
          onClick={handleToggleMenu}
          className="text-3xl cursor-pointer lg:hidden block"
        />
      )}

      {/* Dropdown menu */}
      <div
        className={`${
          toggleMenu ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        } transition-all absolute top-20 lg:hidden block`}
      >
        <DropdownMenu setToggleMenu={setToggleMenu} />
      </div>

      {/* Logo */}
      <div className="flex gap-2 items-center">
        <Link to="/">
          <img src="/logo.png" alt="logo" width={60} height={60} className="cursor-pointer" />
        </Link>
        <div className="lg:flex flex-col hidden">
          <span className="font-bold">هومینکس</span>
        </div>
      </div>

      {/* Menu */}
      <div className="hidden lg:flex">
        <ul className="flex gap-7 mr-[-90px] sm:mr-0 justify-center [&>li]:cursor-pointer [&>li]:relative">
          {routes.map((item, i) => (
            <li key={i} className="relative group flex flex-col items-center">
              <Link
                to={item.route}
                className="relative z-10 transition-colors duration-300 group-hover:text-white/70"
              >
                {item.title}
              </Link>
              {item.title === "ویژگی خانه من" && (
                <span className="inline-flex absolute top-[-20px] left-[-15px] z-10 items-center px-2 py-1 text-[10px] font-medium text-green-800 bg-green-100 rounded-full animate-pulse">
                  بزودی
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* User icon */}
      <a href="https://dash.hominex.ir/" className="sm:block hidden">
        <div
          onClick={notify}
          className="cursor-pointer transition-all hover:bg-white sm:p-3 rounded-sm hover:text-black"
        >
          <FiUser className="text-2xl" />
        </div>
      </a>
    </div>
  );
};

export default Header;
