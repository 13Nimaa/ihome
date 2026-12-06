import React, { useState, useEffect } from 'react';
import Modal from 'react-modal';
import "../style/ForYou.css";

const ForYou = ({ parcelData }) => {
    const [showModal, setShowModal] = useState(false);
    const [form1, setForm1] = useState({ fullName: '', numberCall: '' });
    const [form2, setForm2] = useState({
        area_new: '', floors_new: '', units_new: '', year_built_new: '', facade_new: '', ownership_new: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState(''); 

    useEffect(() => {
        Modal.setAppElement('#root');
    }, []);

    const qdmtLabels = {
        0: "بایر",
        1: "در حال ساخت",
        2: "۱ تا ۵",
        3: "۵ تا ۱۵",
        4: "۱۵ تا ۳۰",
        5: "۳۰ تا ۵۰",
        6: "بالای ۵۰"
    };
    const facadeLabels = {
        1: "سنگی", 2: "آجری", 3: "ترکیبی", 4: "کامپوزیت", 5: "سیمانی",
        6: "بدون نما", 7: "درحال ساخت", 8: "مغازه", 9: "شیشه ای"
    };
    const malkiatLabels = {
        1: "خصوصی", 2: "دولتی"
    };

    function getLabel(value, labels) {
        return (value !== null && value !== undefined && labels.hasOwnProperty(value))
            ? labels[value]
            : value || "نامشخص";
    }

    const current = {
        area: parcelData?.area ? Math.round(parcelData.area).toLocaleString() : '',
        floors: parcelData?.properties?.tdad_tbqe || '',
        units: parcelData?.properties?.tdad_vahed || '',
        year_built: getLabel(parcelData?.properties?.qdmt, qdmtLabels),
        facade: getLabel(parcelData?.properties?.nama, facadeLabels),
        ownership: getLabel(parcelData?.properties?.malkiat, malkiatLabels),
        code: parcelData?.object_id || parcelData?.code || '',
    };

    const showmassForyouMessage = (type, msg) => {
        setMessage(msg);
        setMessageType(type);
        const el = document.querySelector('.massForyou');
        if (el) {
            el.classList.add('active');
            el.classList.remove('er', 'suc');
            el.classList.add(type === 'error' ? 'er' : 'suc');
            setTimeout(() => {
                el.classList.remove('active', 'er', 'suc');
                setMessage('');
                setMessageType('');
            }, 5000);
        }
    };

    const handleForm1Change = e => {
        setForm1({ ...form1, [e.target.name]: e.target.value });
    };

    const handleForm1Submit = e => {
        e.preventDefault();
        const nameRegex = /^[\u0600-\u06FF\s]{3,35}$/;
        const phoneRegex = /^09\d{9}$/;

        if (!nameRegex.test(form1.fullName)) {
            return showmassForyouMessage('error', 'نام باید فقط شامل حروف فارسی و حداقل ۳ و حداکثر ۳۵ حرف باشد.');
        }
        if (!phoneRegex.test(form1.numberCall)) {
            return showmassForyouMessage('error', 'شماره تماس باید ۱۱ رقمی باشد و با 09 شروع شود.');
        }

        setShowModal(true);
    };

    const handleForm2Change = e => {
        setForm2({ ...form2, [e.target.name]: e.target.value });
    };

    const handleForm2Submit = async e => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        const payload = {
            full_name: form1.fullName,
            phone_number: form1.numberCall,
            parcel_code: current.code,
            area_current: current.area,
            area_new: form2.area_new,
            floors_current: current.floors,
            floors_new: form2.floors_new,
            units_current: current.units,
            units_new: form2.units_new,
            year_built_current: parcelData?.properties?.qdmt ?? '',
            year_built_new: form2.year_built_new,
            facade_current: parcelData?.properties?.nama ?? '',
            facade_new: form2.facade_new,
            ownership_current: parcelData?.properties?.malkiat ?? '',
            ownership_new: form2.ownership_new,
        };

        try {
            const res = await fetch('https://parcels.hominex.ir/api/parcel-correction/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                await res.json();
                showmassForyouMessage('success', 'درخواست شما با موفقیت ثبت شد.');
                setShowModal(false);
                setForm1({ fullName: '', numberCall: '' });
                setForm2({ area_new: '', floors_new: '', units_new: '', year_built_new: '', facade_new: '', ownership_new: '' });
            } else {
                const text = await res.text();
                console.error('API Error:', text);
                showmassForyouMessage('error', `خطا در ثبت درخواست. کد خطا: ${res.status}`);
            }
        } catch (err) {
            console.error('Network Error:', err);
            showmassForyouMessage('error', 'خطا در ارتباط با سرور. لطفاً اینترنت خود را بررسی کنید.');
        }
        setLoading(false);
    };

    const closeModal = () => {
        setShowModal(false);
    };

    return (
        <div className="ForYou">
            <div className="massForyou">
                <p>{message}</p>
            </div>

            <form onSubmit={handleForm1Submit}>
                <h2>آیا این ملک شماست!؟</h2>
                <div className="inputs">
                    <span className='input_lable'>
                        <label htmlFor="fullName">نام کامل</label>
                        <input
                            type="text"
                            id='fullName'
                            name='fullName'
                            placeholder='مثلا محمد کریمی'
                            value={form1.fullName}
                            onChange={handleForm1Change}
                            onBeforeInput={e => {
                                if (!/^[آ-یءئأإآة‌\s]$/.test(e.data)) {
                                    e.preventDefault();
                                    showmassForyouMessage('error', 'لطفاً فقط حروف فارسی وارد کنید.');
                                }
                            }}
                            onPaste={e => {
                                const pasted = e.clipboardData.getData('Text');
                                if (!/^[آ-یءئأإآة‌\s]*$/.test(pasted)) {
                                    e.preventDefault();
                                    showmassForyouMessage('error', 'فقط حروف فارسی مجاز هستند.');
                                }
                            }}
                            required
                        />

                    </span>

                    <span className='input_lable'>
                        <label htmlFor="numberCall">شماره تماس</label>
                        <input
                            type="text"
                            id='numberCall'
                            name='numberCall'
                            placeholder='مثلا 09123689510'
                            value={form1.numberCall}
                            onChange={handleForm1Change}
                            onBeforeInput={e => {
                                if (!/^[0-9]$/.test(e.data)) {
                                    e.preventDefault();
                                    showmassForyouMessage('error', 'لطفاً فقط عدد وارد کنید.');
                                }
                            }}
                            onPaste={e => {
                                const pasted = e.clipboardData.getData('Text');
                                if (!/^\d*$/.test(pasted)) {
                                    e.preventDefault();
                                    showmassForyouMessage('error', 'فقط عدد مجاز است.');
                                }
                            }}
                            inputMode="numeric"
                            pattern="\d*"
                            required
                        />

                    </span>
                </div>

                <input type="submit" value="درخواست اصلاح" />
            </form>

            <Modal
                isOpen={showModal}
                onRequestClose={closeModal}
                className="popup-modal"
                overlayClassName="popup-overlay"
                ariaHideApp={false}
                shouldCloseOnOverlayClick={true}
                shouldCloseOnEsc={true}
            >
                <form onSubmit={handleForm2Submit} className="correction-form">
                    <div className="form_content">
                        <h3>فرم اصلاح اطلاعات ملک</h3>
                        <div className="field-row">
                            <span>مساحت فعلی: </span>
                            <input name="area_new" value={form2.area_new} onChange={handleForm2Change} placeholder={ 'مقدار فعلی : ' + current.area + ' متر ' } />
                        </div>
                        <div className="field-row">
                            <span>تعداد طبقات فعلی: </span>
                            <input name="floors_new" value={form2.floors_new} onChange={handleForm2Change} placeholder={'مقدار فعلی : ' + current.floors + ' طبقه '} />
                        </div>
                        <div className="field-row">
                            <span>تعداد واحد فعلی: </span>
                            <input name="units_new" value={form2.units_new} onChange={handleForm2Change} placeholder={'مقدار فعلی : ' + current.units + ' واحد '} />
                        </div>
                        <div className="field-row">
                            <span>قدمت/سال ساخت فعلی: </span>
                            <input name="year_built_new" value={form2.year_built_new} onChange={handleForm2Change} placeholder={'مقدار فعلی : ' + current.year_built} />
                        </div>
                        <div className="field-row">
                            <span>جنس نما فعلی: </span>
                            <input name="facade_new" value={form2.facade_new} onChange={handleForm2Change} placeholder={'مقدار فعلی : ' + current.facade} />
                        </div>
                        <div className="field-row">
                            <span>مالکیت فعلی: </span>
                            <input name="ownership_new" value={form2.ownership_new} onChange={handleForm2Change} placeholder={'مقدار فعلی : ' + current.ownership} />
                        </div>
                        <button type="submit" disabled={loading}>{loading ? 'در حال ارسال...' : 'ثبت اصلاحات'}</button>
                        <button type="button" onClick={closeModal} className="close-btn">بستن</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default ForYou;
