import react from 'react';
import "../style/Footer.css";

const Footer = () => {
    return(
        <footer className='center_center'>
            <section className="info">
                <img id='logo' src="../media/logo_footer.png" alt="logo" />
                <h2>هومینکس | hominex</h2>
                <p>آینده هوشمند برای خانه تو</p>
                <img id='enemad' src="../media/enemad.png" alt="enemad" />
            </section>
            <section className="links">
                <h3>لینک های سریع : </h3>
                <a href="">هومینکس</a>
                <a href="">انتخاب قطعه</a>
                <a href="">معرفی محلات</a>
                <a href="">مشاوره تخصصی</a>
                <a href="">درباره ما</a>
                <a href="">ارتباط با ما</a>
            </section>
            <section className="search">
                <div className="search_box">
                    <input type="text" placeholder='جست و جو کنید ...'/>
                    <i className="ri-search-2-line center_center"></i>
                </div>
                <p>مارا در شبکه های اجتماعی دنبال کنید</p>
                <div className="sociaol center_center">
                    <a href=""><i className="ri-instagram-line"></i></a>
                    <a href=""><i className="ri-telegram-2-line"></i></a>
                    <a href=""><i className="ri-whatsapp-line"></i></a>
                    <a href=""><i className="ri-youtube-line"></i></a>
                </div>
                <p id='hoghogh'>تمامی حقوق مادی و معنوی اسن وب سایت متعلق به hominex است.</p>
            </section>
        </footer>
    )
}

export default Footer;