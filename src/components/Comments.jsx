import React, { useState } from "react";
import "../style/Comments.css";

const Comments = ({ parcelData }) => {
    const [formData, setFormData] = useState({
        name: "",
        phone_number: "",
        message: "",
        parcelId: parcelData?.object_id || null,
        type: "general"
    });

    const [loading, setLoading] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);
    const [selectedType, setSelectedType] = useState('نظر عمومی');
    const [errorMsg, setErrorMsg] = useState('');
    const [errors, setErrors] = useState({});

    const persianNameRegex = /^[آ-یءئأإآة‌\s]{3,35}$/;
    const phoneRegex = /^09\d{9}$/;

    const showMassMessage = (type, msg) => {
        setErrorMsg(msg);
        const massElement = document.querySelector('.mass');
        if (massElement) {
            massElement.classList.add('active');
            massElement.classList.remove('er', 'suc');
            if (type === 'error') {
                massElement.classList.add('er');
            } else if (type === 'success') {
                massElement.classList.add('suc');
            }
    
            setTimeout(() => {
                massElement.classList.remove('active', 'er', 'suc');
                setErrorMsg('');
            }, 5000);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        let valid = true;
        let errorMsg = '';
    
        if (name === 'name') {
            if (!persianNameRegex.test(value)) {
                valid = false;
                showMassMessage('error', 'نام باید فقط شامل حروف فارسی و حداقل ۳ و حداکثر ۳۵ حرف باشد.');
            }
        }
    
        if (name === 'phone_number') {
            if (!phoneRegex.test(value)) {
                valid = false;
                showMassMessage('error', 'شماره تماس باید فقط عدد باشد، ۱۱ رقم و با 09 شروع شود.');
            }
        }
    
        if (name === 'message') {
            if (value.length < 10 || value.length > 1000) {
                valid = false;
                showMassMessage('error', 'متن پیام باید حداقل ۱۰ و حداکثر ۱۰۰۰ کاراکتر باشد.');
            }
        }
    
        setErrors(prev => ({ ...prev, [name]: !valid ? errorMsg : '' }));
    
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };
    

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSubmitStatus(null);

        try {
            const feedbackData = {
                type: formData.type,
                name: formData.name,
                phone_number: formData.phone_number,
                message: formData.message,
                parcel_id: formData.parcelId,
                parcel_info: parcelData ? {
                    object_id: parcelData.object_id,
                    address: parcelData.address,
                    neighborhood: parcelData.neighborhood,
                    landuse_type: parcelData.landuse_type?.name
                } : null
            };

            const response = await fetch('https://hominex-backend.ir/api/feedback/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify(feedbackData)
            });

            if (response.ok) {
                showMassMessage('success', 'پیام شما با موفقیت ارسال شد. از نظر شما متشکریم!');
                setFormData({
                    name: "",
                    phone_number: "",
                    message: "",
                    parcelId: parcelData?.object_id || null,
                    type: "general"
                });
            } else {
                const errorData = await response.json();
                setSubmitStatus('error');
                console.error('Feedback submission error:', errorData);
            }
        } catch (error) {
            showMassMessage('error', ' خطا در ارسال پیام. لطفاً دوباره تلاش کنید.');
        } finally {
            setLoading(false);
        }
    };

    function toggleSelect() {
        document.querySelector('.btns')?.classList.toggle('active');
        document.querySelector('.select h4')?.classList.toggle('active');
    }

    return (
        <div className="Comments center_center">
            <div className="mass">
                {errorMsg && <p>{errorMsg}</p>}
            </div>

            <form onSubmit={handleSubmit} className="center_center comments-form-rtl">
                <div className="blur"></div>
                <h2>ثبت نظر و پیشنهاد ... !</h2>
                {parcelData && (
                    <div className="parcel-info">
                        {parcelData.address && <p>آدرس: {parcelData.address}</p>}
                    </div>
                )}
                <div className="inputs">
                    <div className="inputGroups">
                        <label htmlFor="name" className="input-label">نام کامل</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            onBeforeInput={e => {
                                if (!/^[آ-یءئأإآة‌\s]$/.test(e.data)) {
                                    e.preventDefault();
                                }
                            }}
                            onPaste={e => {
                                const pasted = e.clipboardData.getData('Text');
                                if (!/^[آ-یءئأإآة‌\s]*$/.test(pasted)) {
                                    e.preventDefault();
                                }
                            }}
                            placeholder="مثلا محمد کریمی"
                            required
                        />
                        <label htmlFor="phone_number" className="input-label">شماره تماس</label>
                        <input
                            type="text"
                            id="phone_number"
                            name="phone_number"
                            value={formData.phone_number}
                            onChange={handleInputChange}
                            onBeforeInput={e => {
                                if (!/^[0-9]$/.test(e.data)) {
                                    e.preventDefault();
                                }
                            }}
                            onPaste={e => {
                                const pasted = e.clipboardData.getData('Text');
                                if (!/^\d*$/.test(pasted)) {
                                    e.preventDefault();
                                }
                            }}
                            inputMode="numeric"
                            pattern="\d*"
                            placeholder="مثلا 09121864023"
                            required
                        />
                    </div>
                    <div className="selected">
                        <label htmlFor="type" className="input-label">نوع نظر</label>
                        <div className="select">
                            <h4 onClick={toggleSelect}>{selectedType} <i className="ri-arrow-down-s-line"></i></h4>
                            <div className="btns">
                                <button type="button" onClick={() => { setSelectedType('نظر عمومی'); toggleSelect(); setFormData(prev => ({ ...prev, type: 'general' })); }}>نظر عمومی</button>
                                <button type="button" onClick={() => { setSelectedType('گزارش مشکل'); toggleSelect(); setFormData(prev => ({ ...prev, type: 'problem' })); }}>گزارش مشکل</button>
                                <button type="button" onClick={() => { setSelectedType('درخواست ویژگی جدید'); toggleSelect(); setFormData(prev => ({ ...prev, type: 'feature' })); }}>درخواست ویژگی جدید</button>
                                <button type="button" onClick={() => { setSelectedType('مشکل در اطلاعات'); toggleSelect(); setFormData(prev => ({ ...prev, type: 'data_error' })); }}>مشکل در اطلاعات</button>
                                <button type="button" onClick={() => { setSelectedType('مشکل عملکرد'); toggleSelect(); setFormData(prev => ({ ...prev, type: 'performance' })); }}>مشکل عملکرد</button>
                                <button type="button" onClick={() => { setSelectedType('مشکل رابط کاربری'); toggleSelect(); setFormData(prev => ({ ...prev, type: 'ui_error' })); }}>مشکل رابط کاربری</button>
                            </div>
                        </div>
                        <select
                            id="type"
                            name="type"
                            value={formData.type}
                            onChange={handleInputChange}
                            style={{ width: '0px', height: '0px', opacity: '0', pointerEvents: 'none' }}
                            required
                        >
                            <option value={formData.type}></option>
                        </select>
                    </div>
                </div>

                <label htmlFor="message" className="text-label">متن پیام</label>
                <textarea
                    name="message"
                    id="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="پیام خود را وارد کنید ...!"
                    required
                ></textarea>

                <button
                    type="submit"
                    disabled={loading}
                    className={loading ? 'loading' : ''}
                >
                    {loading ? 'در حال ارسال...' : 'ارسال پیام'}
                </button>

            </form>
        </div>
    );
};

export default Comments;
