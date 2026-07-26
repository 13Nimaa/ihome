import React from 'react';
import "../style/FunctionalInfo.css";
import "../style/icon/remixicon.css";

const FunctionalInfo = ({ parcelData, staticData }) => {
  // اگر داده‌ها هنوز بارگذاری نشده، نمایش اسکلت لودینگ
  if (!staticData && !parcelData) {
    return (
      <div className="FunctionalInfo">
        <h2 className='title'>اطلاعات عملکردی</h2>
        <div className="functional-content skeleton-loading">
          <div className="landuse-box"></div>
          <div className="activity-box"></div>
        </div>
      </div>
    );
  }

  // استخراج داده‌ها
  const props = staticData?.properties || {};
  
  // ترکیب داده‌های API و استاتیک
  const landuseId = props.Landuse_id || parcelData.landuse_id || 0;
  const activityId = props.activity_id || parcelData.activity_id || 0;
  
  // تعریف انواع کاربری‌ها و فعالیت‌ها
  const landuseTypes = {
    10: { name: "مسکونی", color: "#3498db", icon: "ri-home-4-line" },
    11: { name: "تجاری", color: "#f39c12", icon: "ri-store-2-line" },
    12: { name: "اداری", color: "#2ecc71", icon: "ri-building-2-line" },
    13: { name: "آموزشی", color: "#9b59b6", icon: "ri-school-line" },
    14: { name: "درمانی", color: "#e74c3c", icon: "ri-hospital-line" },
    15: { name: "تجاری محلی", color: "#f1c40f", icon: "ri-shopping-bag-line" },
    16: { name: "فرهنگی", color: "#1abc9c", icon: "ri-film-line" },
    17: { name: "بهداشتی", color: "#e67e22", icon: "ri-mental-health-line" },
    18: { name: "ورزشی", color: "#3498db", icon: "ri-basketball-line" },
    19: { name: "فضای سبز", color: "#2ecc71", icon: "ri-plant-line" },
    20: { name: "مذهبی", color: "#9b59b6", icon: "ri-building-4-line" },
    21: { name: "صنعتی", color: "#7f8c8d", icon: "ri-factory-line" },
    22: { name: "حمل و نقل", color: "#34495e", icon: "ri-bus-line" },
    23: { name: "پارکینگ", color: "#95a5a6", icon: "ri-parking-line" },
    24: { name: "نظامی", color: "#c0392b", icon: "ri-government-line" },
    25: { name: "تأسیسات شهری", color: "#d35400", icon: "ri-community-line" },
  };
  
  const activityTypes = {
    100: { name: "مسکونی تک واحدی", description: "واحد مسکونی ویلایی یا تک‌خانوار" },
    101: { name: "مسکونی چند واحدی", description: "مجتمع مسکونی آپارتمانی" },
    102: { name: "تجاری روزانه", description: "مانند خواربار فروشی و میوه فروشی" },
    103: { name: "تجاری هفتگی", description: "مانند لباس فروشی و لوازم خانگی" },
    104: { name: "تجاری ماهانه", description: "مانند مبل فروشی و لوازم لوکس" },
    105: { name: "اداری دولتی", description: "ساختمان‌های اداری و سازمان‌های دولتی" },
    106: { name: "اداری خصوصی", description: "دفاتر اداری خصوصی و شرکت‌ها" },
    107: { name: "آموزشی ابتدایی", description: "مدارس ابتدایی و پیش‌دبستانی" },
    108: { name: "آموزشی متوسطه", description: "مدارس راهنمایی و دبیرستان" },
    109: { name: "آموزشی عالی", description: "دانشگاه‌ها و مراکز آموزش عالی" },
    110: { name: "درمانی محلی", description: "درمانگاه‌ها و مطب‌های پزشکی" },
    111: { name: "درمانی منطقه‌ای", description: "بیمارستان‌های کوچک و پلی‌کلینیک‌ها" },
    112: { name: "درمانی شهری", description: "بیمارستان‌های بزرگ و مراکز تخصصی" },
  };
  
  // انتخاب کاربری و فعالیت مناسب یا نمایش "نامشخص"
  const landuse = landuseTypes[landuseId] || { name: "نامشخص", color: "#95a5a6", icon: "ri-question-mark" };
  const activity = activityTypes[activityId] || { name: "نامشخص", description: "اطلاعات دقیق فعالیت قطعه مشخص نیست" };

  return (
    <div className="FunctionalInfo">
      <h2 className='title'>اطلاعات عملکردی</h2>
      
      <div className="functional-content">
        <div className="landuse-box" style={{borderColor: landuse.color}}>
          <div className="landuse-header">
            <i className={landuse.icon} style={{color: landuse.color}}></i>
            <h3>نوع کاربری</h3>
          </div>
          <div className="landuse-body">
            <div className="landuse-name" style={{color: landuse.color}}>{landuse.name}</div>
            <div className="landuse-id">کد کاربری: {landuseId}</div>
          </div>
        </div>
        
        <div className="activity-box">
          <div className="activity-header">
            <i className="ri-function-line"></i>
            <h3>نوع فعالیت</h3>
          </div>
          <div className="activity-body">
            <div className="activity-name">{activity.name}</div>
            <div className="activity-id">کد فعالیت: {activityId}</div>
            <div className="activity-description">{activity.description}</div>
          </div>
        </div>
      </div>
      
      <div className="functional-note">
        <i className="ri-information-line"></i>
        <p>
          کاربری و فعالیت قطعه تعیین‌کننده نوع استفاده مجاز از زمین و ساختمان است.
          {landuseId > 0 && <span> کاربری <strong>{landuse.name}</strong> نشان‌دهنده {getLanduseDescription(landuseId)} است.</span>}
        </p>
      </div>
    </div>
  );
};

// توضیحات تکمیلی درباره کاربری‌ها
const getLanduseDescription = (id) => {
  const descriptions = {
    10: "استفاده مسکونی برای اسکان خانوارها",
    11: "فعالیت‌های تجاری و کسب و کار",
    12: "فعالیت‌های اداری و خدمات دفتری",
    13: "فعالیت‌های آموزشی و تحصیلی",
    14: "خدمات بهداشتی و درمانی",
    15: "فعالیت‌های تجاری در مقیاس محلی",
    16: "فعالیت‌های فرهنگی و هنری",
    17: "خدمات بهداشتی و سلامت",
    18: "فعالیت‌های ورزشی و تفریحی",
    19: "فضای سبز و پارک‌های عمومی",
    20: "فعالیت‌های مذهبی و عبادی",
    21: "فعالیت‌های صنعتی و تولیدی",
    22: "خدمات حمل و نقل عمومی",
    23: "پارکینگ و توقفگاه خودرو",
    24: "استفاده‌های نظامی و انتظامی",
    25: "تأسیسات و تجهیزات شهری",
  };
  
  return descriptions[id] || "نوع خاصی از استفاده از زمین";
};

export default FunctionalInfo; 