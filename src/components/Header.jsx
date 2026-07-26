import React, { useEffect, useState } from "react";
import { Link, useLocation } from 'react-router-dom';
import "../style/Header.css";
import "../style/font.css";
import "../style/icon/remixicon.css";

const Header = () => {
    const [scrollActive, setScrollActive] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const [menuActive, setMenuActive] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.innerWidth <= 600) return;
            setScrollActive(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleTheme = () => {
        const newTheme = isDark ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        setIsDark(!isDark);
        localStorage.setItem("theme", newTheme);
    };

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") || "light";
        document.documentElement.setAttribute("data-theme", savedTheme);
        setIsDark(savedTheme === "dark");
    }, []);

    const headerClass = `${scrollActive || menuActive ? "active" : ""}`;

    return (
        <header className={headerClass}>
            <div
                className="menuBar center_center"
                onClick={() => { setMenuActive(prev => !prev); document.querySelector('.menuBar i').classList.toggle('ri-close-large-line') }}
            >
                <i className="ri-menu-2-line"></i>
            </div>
            <div className="logo">
                <img src="../media/logo.png" alt="لوگو" />
                <h2>ویژگی خانه من</h2>
            </div>
            <nav className="nav">
                <ul>
                    <li><i className="ri-home-office-line"></i><a href="https://hominex.ir/estates">بازار املاک</a></li>
                    <li><i className="ri-headphone-line"></i><a href="https://hominex.ir/consultation">مشاور خرید</a></li>
                    <li><i className="ri-road-map-line"></i><a href="https://hominow.ir/mahallat/">معرفی محلات</a></li>
                    <li><i className="ri-megaphone-line"></i><a href="https://hominow.ir/blog">هومینکس مگ</a></li><li className="jostmobil block md:hidden">
                        <i className="ri-home-wifi-line"></i>
                        <a href="https://hominow.ir/realEstates">مشاورین املاک</a>
                    </li>
                    <li className="jostmobil block md:hidden">
                        <i className="ri-information-line"></i>
                        <a href="https://hominex.ir/about">درباره هومینکس</a>
                    </li>

                </ul>
            </nav>
            <div className="theme_button" aria-label="تغییر تم">
                <i className={isDark ? "ri-moon-fill" : "ri-sun-fill"} onClick={toggleTheme}></i>
                <a href="https://dash.hominex.ir/"><i className="ri-user-line"></i></a>
            </div>
        </header>
    );
};

export default Header;