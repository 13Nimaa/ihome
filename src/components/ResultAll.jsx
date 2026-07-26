import React, { useState, useEffect } from 'react';
import "../style/ResultAll.css";

const ResultAll = () => {
  const data = [
    { title: "پیشرفت پروژه", percent: 38 },
    { title: "رضایت مشتری", percent: 80 },
    { title: "تکمیل وظایف", percent: 60 },
    { title: "تکمیل وظایف", percent: 60 },
    { title: "رضایت مشتری", percent: 80 },
    { title: "پیشرفت پروژه", percent: 38 },
  ];

  return (
    <div className="ResultAll">
      <h2 className='title'>جمع‌بندی نهایی</h2>
      <div className="progress-circles">
        {data.map((item, index) => (
          <div key={index} className="progress-item">
            <AnimatedCircularProgress percent={item.percent} />
            <h3>{item.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};


const getColorByPercent = (percent) => {
  const hue = (percent * 1.2).toString(10);
  return `hsl(${hue}, 100%, 50%)`;
};

const AnimatedCircularProgress = ({ percent }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(percent);
    }, 100);
    return () => clearTimeout(timer);
  }, [percent]);

 
  const currentColor = getColorByPercent(progress);

  return (
    <div className="circular-progress">
      <svg viewBox="0 0 100 100">
        <circle className="bg" cx="50" cy="50" r="45" />
        <circle
          className="progress"
          cx="50"
          cy="50"
          r="45"
          stroke={currentColor}
          strokeDasharray={`${progress * 2.83} 283`}
          transform="rotate(-90 50 50)"
        />
      </svg>
      <span className="percent-text">{progress}%</span>
    </div>
  );
};

export default ResultAll;