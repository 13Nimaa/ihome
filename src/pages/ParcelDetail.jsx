import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import MapWithNearestPoint from "../components/MapWithNearestPoint.jsx";
import MoarefiKoli from "../components/MoarefiKoli.jsx";
import Kalbadi from "../components/Kalbadi.jsx";
import OtherData from "../components/OtherData.jsx";
import DastresiMabar from "../components/DastresiMabar.jsx";
import NearestLocations from "../components/NearestLocations.jsx";
import ResultAll from "../components/ResultAll.jsx";
import { Mosaic } from "react-loading-indicators";
import Comments from "../components/Comments.jsx";
import ForYou from "../components/ForYou.jsx";
import Footer from "../components/Footer.jsx";
import "../style/Responsive.css";
import "../style/Skeleton.css";

const ParcelDetail = () => {
  const { id } = useParams();
  const [parcelData, setParcelData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [staticDataLoaded, setStaticDataLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingMessage, setLoadingMessage] = useState("در حال بارگذاری اطلاعات قطعه...");
  const [isMenuActive, setIsMenuActive] = useState(false);
  const [activeLink, setActiveLink] = useState("MoarefiKoli");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Mouse movement handler
  useEffect(() => {
    const handleMouseMove = (event) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const fetchParcelData = async () => {
      try {
        setLoading(true);
        setLoadingProgress(0);
        setLoadingMessage("در حال راه‌اندازی...");

        setLoadingProgress(20);
        setLoadingMessage("اتصال به سرور...");

        const fetchUrl = `https://hominex-backend.ir/api/parcels/${id}/`;

        setLoadingProgress(40);
        setLoadingMessage("دریافت اطلاعات قطعه...");

        const response = await fetch(fetchUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          mode: 'cors',
          credentials: 'omit',
        });

        if (!response.ok) {
          throw new Error(`Error fetching data: ${response.status}`);
        }

        setLoadingProgress(70);
        setLoadingMessage("پردازش اطلاعات...");

        const data = await response.json();

        setLoadingProgress(90);
        setLoadingMessage("آماده‌سازی برای نمایش...");

        await new Promise(resolve => setTimeout(resolve, 300));

        setLoadingProgress(100);
        setLoadingMessage("اطلاعات آماده است!");

        setTimeout(() => {
          setParcelData(data);
          setLoading(false);
        }, 500);

      } catch (err) {
        setError(`خطا در بارگذاری از API: ${err.message}`);
        setLoading(false);
      }
    };

    if (id) {
      fetchParcelData();
    }
  }, [id]);

  useEffect(() => {
    if (!loading && parcelData) {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        setActiveLink(hash);
        const target = document.getElementById(hash);
        if (target) {
          setTimeout(() => {
            target.scrollIntoView({ behavior: "smooth" });
          }, 300); // کمی تاخیر برای اطمینان از render
        }
      } else {
        setActiveLink("MoarefiKoli");
        const firstLink = document.getElementById("MoarefiKoli");
        if (firstLink) {
          setTimeout(() => {
            firstLink.scrollIntoView({ behavior: "smooth" });
          }, 300);
        }
      }
    }
  }, [loading, parcelData]);


  const handleOpenClick = () => {
    setIsMenuActive(true);
  };

  const handleCloseClick = () => {
    setIsMenuActive(false);
  };

  const handleLinkClick = (linkId) => {
    setIsMenuActive(false);
    setActiveLink(linkId);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading-overlay">
          <div className="">
            <div className=""></div>
            <Mosaic color="#31aecc" size="medium" text="" textColor="" />
            <h3>{loadingMessage}</h3>
          </div>
        </div>
      </div>
    );
  }

  if (error && !parcelData) {
    return (
      <div className="container">
        <div className="error-container">
          <h2>خطا در بارگذاری اطلاعات</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="retry-button">تلاش مجدد</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div
        className="mousecontoroler"
        style={{
          left: `${mousePosition.x - 20}px`, // Center the div (width/2)
          top: `${mousePosition.y - 20}px`,  // Center the div (height/2)
        }}
      ></div>
      {staticDataLoaded && (
        <div className="alert">
          <p className='alert-text'>اطلاعات از منبع محلی بارگذاری شده است. برخی ویژگی‌ها ممکن است محدود باشند.</p>
        </div>
      )}
      <div className={`langarmenu ${isMenuActive ? 'active' : ''}`}>
        <div className="backtohome">
          <a href="/">انتخاب قطعه جدید <i className="ri-arrow-go-back-line"></i></a>
        </div>
        <img src="../media/close.png" className='ocbtn' alt="بستن منو" onClick={handleCloseClick} />
        <img src="../media/open.png" className='ocbtn open' alt="باز کردن منو" onClick={handleOpenClick} />
        <a
          href="#MoarefiKoli"
          className={activeLink === "MoarefiKoli" ? "active" : ""}
          onClick={() => handleLinkClick("MoarefiKoli")}
        >
          <img src="../media/moarefikoli.svg" className='iconsvg' alt="" />  <p>مشخصات اولیه</p>
        </a>
        <a
          href="#Kalbadi"
          className={activeLink === "Kalbadi" ? "active" : ""}
          onClick={() => handleLinkClick("Kalbadi")}
        >
          <img src="../media/kalbadi.svg" className='iconsvg' alt="" /> <p>ویژگی های کالبدی</p>
        </a>
        <a
          href="#MapWithNearestPoint"
          className={activeLink === "MapWithNearestPoint" ? "active" : ""}
          onClick={() => handleLinkClick("MapWithNearestPoint")}
        >
          <img src="../media/mapwitnearestpoint.svg" className='iconsvg' alt="" /> <p>نزدیک ترین دسترسی ها</p>
        </a>
        <a
          href="#DastresiMabar"
          className={activeLink === "DastresiMabar" ? "active" : ""}
          onClick={() => handleLinkClick("DastresiMabar")}
        >
          <img src="../media/datresimabar.svg" className='iconsvg' alt="" /> <p>مشخصات معابر</p>
        </a>
        <a
          href="#OtherData"
          className={activeLink === "OtherData" ? "active" : ""}
          onClick={() => handleLinkClick("OtherData")}
        >
          <img src="../media/otherdata.svg" className='iconsvg' alt="" /> <p>کاربری های نزدیک</p>
        </a>
        <a
          href="#Comments"
          className={activeLink === "Comments" ? "active" : ""}
          onClick={() => handleLinkClick("Comments")}
        >
          <img src="../media/comments.svg" className='iconsvg' alt="" /> <p>نظرات</p>
        </a>
        <a
          href="#ForYou"
          className={activeLink === "ForYou" ? "active" : ""}
          onClick={() => handleLinkClick("ForYou")}
        >
          <img src="../media/foryou.svg" className='iconsvg' alt="" /> <p>برای شما</p>
        </a>
      </div>
      <div className="slids">
        <div id="MoarefiKoli" className='datadbox'>
          <MoarefiKoli parcelData={parcelData} />
        </div>
        <div id="Kalbadi" className='datadbox'>
          <Kalbadi parcelData={parcelData} />
        </div>
        <div id="MapWithNearestPoint" className='datadbox'>
          <MapWithNearestPoint parcelData={parcelData} />
        </div>
        <div id="DastresiMabar" className='datadbox'>
          <DastresiMabar parcelData={parcelData} mabarIdOrIds={parcelData?.properties?.mabar_id?.toString()} />
        </div>
        <div id="OtherData" className='datadbox'>
          <OtherData parcelData={parcelData} />
        </div>
        <div id="Comments" className='datadbox'>
          <Comments parcelData={parcelData} />
        </div>
        <div id="ForYou" className='datadbox'>
          <ForYou parcelData={parcelData} />
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default ParcelDetail;