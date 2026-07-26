import React from 'react';
import "../style/FinalAnalysis.css";
import "../style/icon/remixicon.css";

const FinalAnalysis = ({ parcelData, staticData }) => {
  // اگر داده‌ها هنوز بارگذاری نشده، نمایش اسکلت لودینگ
  if (!staticData && !parcelData) {
    return (
      <div className="FinalAnalysis">
        <h2 className='title'>جمع‌بندی و تحلیل نهایی</h2>
        <div className="analysis-loading">
          <div className="analysis-section skeleton-box"></div>
          <div className="analysis-section skeleton-box"></div>
          <div className="analysis-section skeleton-box"></div>
        </div>
      </div>
    );
  }

  // استخراج داده‌ها از API و فایل استاتیک
  const props = staticData?.properties || {};
  
  // ترکیب داده‌ها
  const landuseId = props.Landuse_id || parcelData.landuse_id || 0;
  const activityId = props.activity_id || parcelData.activity_id || 0;
  const area = props.Shape_Area || parcelData.area || 0;
  const floorCount = props.tdad_tbqe || parcelData.floor_count || 0;
  const streetId = props.mabaar_id || parcelData.street_id || 0;
  
  // تحلیل‌های متفاوت بر اساس نوع کاربری
  const analyzeLanduse = () => {
    if (landuseId === 10) {
      return "کاربری مسکونی این قطعه امکان استفاده مسکونی را فراهم می‌کند. با توجه به مساحت و تعداد طبقات مجاز، این قطعه مناسب برای ساخت واحدهای مسکونی است.";
    } else if (landuseId === 11 || landuseId === 15) {
      return "کاربری تجاری این قطعه امکان فعالیت‌های تجاری و کسب و کار را فراهم می‌کند. موقعیت قطعه در دسترسی به معابر اصلی می‌تواند بر رونق کسب و کار تأثیرگذار باشد.";
    } else if (landuseId === 13) {
      return "کاربری آموزشی این قطعه امکان استفاده برای فعالیت‌های آموزشی را فراهم می‌کند. این قطعه می‌تواند برای احداث مدرسه، آموزشگاه یا سایر مراکز آموزشی استفاده شود.";
    } else if (landuseId === 14 || landuseId === 17) {
      return "کاربری درمانی این قطعه امکان استفاده برای فعالیت‌های بهداشتی و درمانی را فراهم می‌کند. این قطعه می‌تواند برای احداث درمانگاه، مطب یا سایر مراکز درمانی استفاده شود.";
    } else if (landuseId === 19) {
      return "کاربری فضای سبز این قطعه بیانگر اختصاص آن به فضای سبز عمومی است. این قطعه نقش مهمی در افزایش سرانه فضای سبز منطقه و بهبود کیفیت محیطی دارد.";
    } else {
      return "کاربری این قطعه امکان استفاده متناسب با ضوابط طرح تفصیلی را فراهم می‌کند. برای اطلاع از جزئیات دقیق ضوابط ساخت و ساز، مراجعه به شهرداری منطقه ضروری است.";
    }
  };

  // تحلیل موقعیت مکانی
  const analyzeLocation = () => {
    // در حالت واقعی از اطلاعات محله و منطقه استفاده می‌شود
    return "موقعیت مکانی این قطعه در محله‌ای با دسترسی مناسب به مراکز خدماتی و شبکه معابر شهری قرار دارد. نزدیکی به امکانات مختلف از جمله مراکز تجاری، آموزشی و فضای سبز از مزایای این موقعیت به شمار می‌رود.";
  };

  // تحلیل دسترسی
  const analyzeAccessibility = () => {
    if (streetId >= 4) {
      return "این قطعه دارای دسترسی مناسب به شبکه معابر اصلی شهر است. قرارگیری در خیابان اصلی، امکان تردد آسان و دسترسی به سیستم حمل و نقل عمومی را فراهم می‌کند.";
    } else if (streetId >= 3) {
      return "این قطعه در یک معبر با عرض متوسط قرار دارد که دسترسی نسبتاً مناسبی به شبکه معابر شهری فراهم می‌کند. مناسب برای کاربری‌های محلی و مسکونی است.";
    } else {
      return "این قطعه در یک معبر فرعی قرار دارد که آرامش و خلوت بیشتری را فراهم می‌کند، اما دسترسی به خدمات شهری و حمل و نقل عمومی محدودتر است.";
    }
  };

  // تحلیل قابلیت توسعه
  const analyzeDevelopmentPotential = () => {
    if (area > 500) {
      return "با توجه به مساحت قابل توجه این قطعه، امکان توسعه و اجرای پروژه‌های بزرگ مقیاس فراهم است. در صورت تأمین سایر شرایط و ضوابط، این قطعه پتانسیل خوبی برای سرمایه‌گذاری دارد.";
    } else if (area > 200) {
      return "مساحت متوسط این قطعه امکان اجرای پروژه‌های متناسب با نیازهای محلی را فراهم می‌کند. تناسب مساحت با کاربری تعیین شده، استفاده بهینه از قطعه را امکان‌پذیر می‌سازد.";
    } else {
      return "مساحت کم این قطعه محدودیت‌هایی برای توسعه ایجاد می‌کند. برای استفاده بهینه از این قطعه، توجه به ضوابط تراکمی و طراحی هوشمندانه ضروری است.";
    }
  };

  // پیشنهادات کاربری بهینه
  const optimumUseSuggestions = () => {
    if (landuseId === 10) {
      if (area > 300) {
        return "با توجه به مساحت مناسب و کاربری مسکونی، این قطعه برای احداث مجتمع مسکونی چند واحدی مناسب است. استفاده از حداکثر تراکم مجاز می‌تواند بهره‌وری اقتصادی را افزایش دهد.";
      } else {
        return "با توجه به مساحت قطعه و کاربری مسکونی، ساخت واحدهای مسکونی کم تراکم یا ویلایی پیشنهاد می‌شود. توجه به طراحی مناسب برای استفاده بهینه از فضا اهمیت دارد.";
      }
    } else if (landuseId === 11 || landuseId === 15) {
      if (streetId >= 4) {
        return "با توجه به کاربری تجاری و قرارگیری در معبر اصلی، این قطعه برای احداث مجتمع تجاری یا پاساژ مناسب است. تمرکز بر تأمین پارکینگ کافی می‌تواند موفقیت پروژه را تضمین کند.";
      } else {
        return "با توجه به کاربری تجاری و قرارگیری در معبر فرعی، این قطعه برای کاربری‌های تجاری محلی مانند سوپرمارکت، نانوایی و سایر خدمات روزانه مناسب است.";
      }
    } else {
      return "استفاده از این قطعه مطابق با کاربری تعیین شده در طرح تفصیلی و با رعایت ضوابط و مقررات شهرسازی پیشنهاد می‌شود. مشاوره با کارشناسان شهرسازی و معماری می‌تواند به بهره‌برداری بهینه کمک کند.";
    }
  };

  return (
    <div className="FinalAnalysis">
      <h2 className='title'>جمع‌بندی و تحلیل نهایی</h2>
      
      <div className="analysis-container">
        <div className="analysis-section">
          <div className="section-header">
            <i className="ri-building-line"></i>
            <h3>تحلیل کاربری</h3>
          </div>
          <p>{analyzeLanduse()}</p>
        </div>
        
        <div className="analysis-section">
          <div className="section-header">
            <i className="ri-map-pin-line"></i>
            <h3>موقعیت مکانی</h3>
          </div>
          <p>{analyzeLocation()}</p>
        </div>
        
        <div className="analysis-section">
          <div className="section-header">
            <i className="ri-road-map-line"></i>
            <h3>دسترسی</h3>
          </div>
          <p>{analyzeAccessibility()}</p>
        </div>
        
        <div className="analysis-section">
          <div className="section-header">
            <i className="ri-arrow-up-line"></i>
            <h3>قابلیت توسعه</h3>
          </div>
          <p>{analyzeDevelopmentPotential()}</p>
        </div>
        
        <div className="analysis-section recommendations">
          <div className="section-header">
            <i className="ri-lightbulb-line"></i>
            <h3>پیشنهادات کاربری بهینه</h3>
          </div>
          <p>{optimumUseSuggestions()}</p>
        </div>
      </div>
      
      <div className="analysis-disclaimer">
        <i className="ri-information-line"></i>
        <p>تحلیل‌های ارائه شده بر اساس داده‌های موجود و بررسی‌های اولیه است. برای تصمیم‌گیری نهایی، مشاوره با کارشناسان متخصص و بررسی دقیق ضوابط و مقررات شهرسازی ضروری است.</p>
      </div>
    </div>
  );
};

export default FinalAnalysis;