import React from "react";
import { FiUser } from "react-icons/fi";
import { GrBlog } from "react-icons/gr";
import { MdOutlineRealEstateAgent, MdOutlineSupportAgent } from "react-icons/md";
import { AiOutlineInfoCircle } from "react-icons/ai";
import { LuLandPlot } from "react-icons/lu";
import { RiHome6Line } from "react-icons/ri";
import { FaLandmark } from "react-icons/fa";
import { Link as RouterLink } from "react-router-dom";

const DropdownMenu = ({ setToggleMenu }) => {
  const items = [
    {
      href: "/about",
      icon: <AiOutlineInfoCircle className="w-7 h-7 opacity-40 transition-opacity duration-200 group-hover:opacity-70" />,
      label: "درباره هومینکس",
      external: false,
    },
    {
      href: "https://hominow.ir/mahallat/",
      icon: <LuLandPlot className="w-7 h-7 opacity-40 transition-opacity duration-200 group-hover:opacity-70" />,
      label: "معرفی محله",
      external: true,
    },
    {
      href: "#",
      icon: <RiHome6Line className="w-7 h-7 opacity-40 transition-opacity duration-200 group-hover:opacity-70" />,
      label: "ویژگی خانه من",
      external: false,
    },
    {
      href: "/estates",
      icon: <MdOutlineRealEstateAgent className="w-7 h-7 opacity-40 transition-opacity duration-200 group-hover:opacity-70" />,
      label: "بازار املاک",
      external: false,
    },
    {
      href: "/consultation",
      icon: <MdOutlineSupportAgent className="w-7 h-7 opacity-40 transition-opacity duration-200 group-hover:opacity-70" />,
      label: "مشاوره خرید",
      external: false,
    },
    {
      href: "/realEstates",
      icon: <FaLandmark className="w-7 h-7 opacity-40 transition-opacity duration-200 group-hover:opacity-70" />,
      label: "مشاورین املاک",
      external: false,
    },
    {
      href: "https://hominow.ir/blog",
      icon: <GrBlog className="w-7 h-7 opacity-40 transition-opacity duration-200 group-hover:opacity-70" />,
      label: "هومینکس مگ",
      external: true,
    },
    {
      href: "https://dash.hominex.ir",
      icon: <FiUser className="w-7 h-7 opacity-40 transition-opacity duration-200 group-hover:opacity-70" />,
      label: "ورود / عضویت",
      external: true,
    },
  ];

  return (
    <div
      dir="rtl"
      className="mt-6 z-20 shadow-xl backdrop-blur-lg bg-[var(--box)]/40 p-5 rounded-2xl w-full mx-auto"
    >
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
        {items.map((item, index) => {
          const content = (
            <div className="group relative flex flex-col items-center justify-center p-4 rounded-xl bg-gray-500/10 border border-white hover:bg-gray-500/20 transition-all duration-300 shadow-sm hover:shadow-md">
              <span className="text-sm font-semibold text-white mb-3 text-center leading-tight">{item.label}</span>
              {item.icon}
              {item.label === "ویژگی خانه من" && (
                <span className="inline-flex absolute top-[-7px] left-[-15px] z-10 items-center px-2 py-1 text-[10px] font-medium text-green-800 bg-green-100 rounded-full animate-pulse">
                  بزودی
                </span>
              )}
            </div>
          );

          // اگر لینک خارجی است از <a> استفاده می‌کنیم
          if (item.external) {
            return (
              <a
                key={index}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setToggleMenu(false)}
              >
                {content}
              </a>
            );
          }

          // لینک داخلی با React Router
          return (
            <RouterLink
              key={index}
              to={item.href}
              onClick={() => setToggleMenu(false)}
            >
              {content}
            </RouterLink>
          );
        })}
      </div>
    </div>
  );
};

export default DropdownMenu;
