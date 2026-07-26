import react from 'react';
import "../style/HowWorking.jsx.css";
import "../style/font.css";
import "../style/icon/remixicon.css";



const HowWorking = () => {
    return (
        <div className="HowWorking">
            <div className="title">
                <h2>ویژگی خانه من چیست ؟</h2>
            </div>   
            <div className="content">
                <div className="box">
                    <img src="media/1.jpg"/>
                    <h3>تحلیل داده ها</h3>
                </div>
                <div className="box">
                    <img src="media/2.jpg"/>
                    <h3>تحلیل داده ها</h3>
                </div>
                <div className="box">
                    <img src="media/3.jpg"/>
                    <h3>تحلیل داده ها</h3>
                </div>
                <div className="box">
                    <img src="media/4.jpg"/>
                    <h3>تحلیل داده ها</h3>
                </div>
            </div>         
        </div>
    );
};

export default HowWorking;
