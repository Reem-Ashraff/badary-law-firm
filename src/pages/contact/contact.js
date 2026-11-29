import React, { useState, useMemo } from "react";
import "./contact.css";
import { useTranslation } from "react-i18next";
// import { Link } from "react-router-dom/cjs/react-router-dom";
import contactEn from "../../locates/en/contact.json";
import contactAr from "../../locates/ar/contact.json";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import axios from "axios";

const Contact = () => {

    const { t } = useTranslation();
    const locations = document.documentElement.lang === "ar" ? contactAr.locations : contactEn.locations;
    const isArabic = document.documentElement.lang === "ar";
    const [formData, setFormData] = useState({
        full_name: "",
        age: "",
        phone: "",
        inquiry: "",
        privacy_accepted: false,
    });
    const [msg, setMsg] = useState("")
    const [closed, setClosed] = useState(true)

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
        console.log(formData)
    };

    const toArabicNumbers = (value = "") => {
        return value.replace(/[0-9]/g, (digit) =>
            "٠١٢٣٤٥٦٧٨٩"[Number(digit)]
        );
    };

    const toEnglishNumbers = (value = "") => {
        return value.replace(/[٠-٩]/g, (digit) =>
            "٠١٢٣٤٥٦٧٨٩".indexOf(digit)
        );
    };

    const LocalizedPhoneInput = useMemo(
        () =>
            React.forwardRef(({ value, onChange, ...props }, ref) => {
                return (
                    <input
                        {...props}
                        ref={ref}
                        value={
                            isArabic
                                ? toArabicNumbers(value || "")
                                : value || ""
                        }
                        onChange={(e) => {
                            onChange(toEnglishNumbers(e.target.value));
                        }}
                        dir="ltr"
                    />
                );
            }),
        [isArabic]
    );

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.privacy_accepted) {
            isArabic
                ? setMsg("يجب الموافقة على سياسة الخصوصية")
                : setMsg("Please accept the privacy policy");
            setClosed(false);
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost/badary_laravel/public/api/consultations",
                {
                    full_name: formData.full_name,
                    age: Number(formData.age),
                    phone: formData.phone,
                    inquiry: formData.inquiry,
                    privacy_accepted: formData.privacy_accepted,
                }
            );

            if (response.data.success) {
                isArabic
                    ? setMsg("تم إرسال طلبك بنجاح، وسيتواصل معك المكتب في أقرب وقت.")
                    : setMsg("Your request has been submitted successfully.")
                setFormData({
                    full_name: "",
                    age: "",
                    phone: "",
                    inquiry: "",
                    privacy_accepted: false,
                });
                setClosed(false);
                return;
            }

        } catch (error) {
            console.error(error.response?.data || error);
            isArabic
                ? setMsg("حدث خطأ أثناء إرسال الطلب، برجاء المحاولة مرة أخرى.")
                : setMsg("Something went wrong. Please try again.")
            setClosed(false);
            return;
        }
    };

    return (
        <>
            <main className="contact-main">
                <section className="hero-section d-flex align-items-center">
                    <div className="col"></div>
                    <div className="col-12 col-lg-8 hero-text d-flex flex-column align-items-center text-center">
                        <h3>{t("contact.title")}</h3>
                        <h1>{t("contact.heading")}</h1>
                        <p>{t("contact.description")}</p>
                    </div>
                    <div className="col"></div>
                </section>

                <div className="d-flex flex-wrap justify-content-between contact-div">
                    <section className="form-section col-12 col-lg-7">
                        <h5>{t("contact.form-heading")}</h5>
                        <p>{t("contact.form-description")}</p>
                        <form onSubmit={handleSubmit} method="post">
                            <div className="d-flex justify-content-between">
                                <input type="text" className="col-7 input" placeholder={t("contact.form-name")} name="full_name" value={formData.full_name} onChange={(e) => handleChange(e)}></input>
                                <input type="text" className="col-4 input" placeholder={t("contact.form-age")} name="age" value={formData.age} onChange={(e) => handleChange(e)}></input>
                            </div>
                            <PhoneInput international inputComponent={LocalizedPhoneInput} className={`international-phone-input col-12 ${isArabic ? "rtl" : "ltr"}`} defaultCountry="EG" placeholder={isArabic ? "رقم الهاتف" : "Phone Number"} value={formData.phone} onChange={(value) => setFormData((prev) => ({ ...prev, phone: value || "", }))} />
                            <textarea type="text" className="col-12 input" rows={4} placeholder={t("contact.form-inquiry")} name="inquiry" value={formData.inquiry} onChange={(e) => handleChange(e)}></textarea>
                            <div className="d-flex check align-items-center">
                                <input type="checkbox" id="agreement" name="privacy_accepted" checked={formData.privacy_accepted} onChange={(e) => handleChange(e)}></input>
                                <label htmlFor="agreement">{t("contact.form-agreement")}</label>
                            </div>
                            <button type="submit" className="col-12">{t("contact.form-btn")}</button>
                        </form>
                    </section>

                    <section className="info-section col-12 col-lg-4">
                        <h3>{t("contact.info-title")}</h3>
                        <div>
                            <div className="d-flex align-items-center info">
                                <i className="bi bi-telephone"></i>
                                <div>{t("contact.mobile")}</div>
                            </div>
                            <div className="d-flex align-items-center info">
                                <i className="bi bi-whatsapp"></i>
                                <a href="https://api.whatsapp.com/send?phone=201026200789&token=eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjEyNSJ9.eyJleHAiOjE3OTUwMDc1MjUsInBob25lIjoiMjAxMDI2MjAwNzg5IiwidGV4dCI6IiIsImNvbnRleHQiOiJBZmozUm92TjFINUJKQlgtczdURVNOem9ZNHZSd0RpVWFSWE00V3AyYWE1WlkxTlNDR2dXZlNXVzROZmJoLUx3a2ZBTGtiMTZMbjR5cEg5aENRUXlxbVB6UUtsakJmaV8tQkZzS2xRMDhuWHB2MHRXQ1pwUUhsd0lScFdTeVlxLXI2eVZnTG10OXE0WjctRnAzVUl5QmJISjJnIiwic291cmNlIjoiIiwiYXBwIjoiZmFjZWJvb2sifQ.ksUnG3BSlVTswuJ5K79tGt4-apDN_Ni0cTn2AiVO4fQvbx2Q6mOWVaMd-2gIM8M5nhps1VOzKSFLqzoDFNr-qQ&fbclid=IwVERDUAVpMgRleHRuA2FlbQIxMABwZG9mBWZkaWQWUSbcaBaSguWVFX9BTAls0hS9GvMXYXNydGMGYXBwX2lkCjY2Mjg1NjgzNzkAAR9gGogXkOctnySNSJyvQxyVL0nUS-C_9soLfn8TVy_r3KFz3auWnMFB6yGNBA_aem_w-E8tNqtyjAvLp3fYA8s7Q" target="_blank" rel="noreferrer">{t("contact.whatsapp")}</a>
                            </div>
                            <div className="d-flex align-items-center info">
                                <i className="bi bi-facebook"></i>
                                <a href="https://www.facebook.com/share/1FRaKvR52q/" target="_blank" rel="noreferrer">{t("contact.facebook")}</a>
                            </div>
                            {locations.map((location, index) => {
                                return (
                                    <div key={index} className="d-flex align-items-center info">
                                        <i className={location.icon}></i>
                                        <div><span>{location.title}</span> {location.location}</div>
                                    </div>
                                )
                            })}
                        </div>
                    </section>
                </div>
            </main>

            {!closed ?
                <div className="d-flex justify-content-center align-items-center overlay">
                    <div className="msg text-center">
                        {msg === "Please accept the privacy policy" || msg === "يجب الموافقة على سياسة الخصوصية"?<i className="bi bi-info-circle"></i>
                        :msg === "Your request has been submitted successfully." || msg === "تم إرسال طلبك بنجاح، وسيتواصل معك المكتب في أقرب وقت."?<i className="bi bi-check-circle-fill"></i>
                        :<i className="bi bi-exclamation-circle"></i>}
                        <div className="text-center">{msg}</div>
                        <button onClick={() => setClosed(true)}>{isArabic ? "حسنا" : "Ok"}</button>
                    </div>
                </div> : ""}
        </>
    )
}
export default Contact;