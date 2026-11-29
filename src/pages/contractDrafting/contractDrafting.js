import React, { useState, useMemo } from "react";
import "./contractDrafting.css";
import { useTranslation } from "react-i18next";
// import { Link } from "react-router-dom/cjs/react-router-dom";
import contractEn from "../../locates/en/contract.json";
import contractAr from "../../locates/ar/contract.json";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import axios from "axios";

const ContractDrafting = () => {

    const { t } = useTranslation();
    const contractItems = document.documentElement.lang === "ar" ? contractAr.helpItems : contractEn.helpItems;
    const whatItems = document.documentElement.lang === "ar" ? contractAr.whatHappensItems : contractEn.whatHappensItems;
    const [formData, setFormData] = useState({
        request_type: "draft",
        contract_type: "",
        full_name: "",
        age: "",
        phone: "",
        other_party: "",
        details: "",
        attachment: null,
        privacy_accepted: false,
    });
    const isArabic = document.documentElement.lang === "ar";
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [loading, setLoading] = useState(false);
    const [closed, setClosed] = useState(true)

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

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                type === "checkbox"
                    ? checked
                    : type === "file"
                        ? files[0] || null
                        : value,
        }));
    };

    const handleRequestType = (type) => {
        setFormData((prev) => ({
            ...prev,
            request_type: type,
            attachment: type === "draft" ? null : prev.attachment,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setMessageType("");

        if (!formData.privacy_accepted) {
            setMessage(t("contract.privacyError"));
            setMessageType("error");
            setClosed(false);
            return;
        }

        if (
            !formData.full_name.trim() ||
            !formData.phone.trim() ||
            !formData.details.trim()
        ) {
            setMessage(t("contract.requiredError"));
            setMessageType("error");
            setClosed(false);
            return;
        }

        if (
            formData.request_type === "review" &&
            formData.attachment &&
            ![
                "application/pdf",
                "application/msword",
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            ].includes(formData.attachment.type)
        ) {
            setMessage(
                isArabic
                    ? "يرجى إرفاق ملف PDF أو DOC أو DOCX فقط."
                    : "Please upload a PDF, DOC, or DOCX file only."
            );
            setMessageType("error");
            setClosed(false);
            return;
        }

        const data = new FormData();

        data.append("request_type", formData.request_type);
        // data.append("contract_type", formData.contract_type);
        data.append("full_name", formData.full_name);
        data.append("age", formData.age);
        data.append("phone", formData.phone);
        data.append("other_party", formData.other_party);
        data.append("details", formData.details);
        data.append("privacy_accepted", "1");

        if (formData.attachment) {
            data.append("attachment", formData.attachment);
        }

        try {
            setLoading(true);

            const response = await axios.post(
                "http://localhost/badary_laravel/public/api/contract-requests",
                data
            );

            if (response.data.success) {
                isArabic
                    ? setMessage("تم إرسال طلبك بنجاح، وسيتواصل معك المكتب في أقرب وقت.")
                    : setMessage("Your contract request has been submitted successfully.")
                setMessageType("success");

                setFormData({
                    request_type: "draft",
                    contract_type: "",
                    full_name: "",
                    age:"",
                    phone: "",
                    other_party: "",
                    details: "",
                    attachment: null,
                    privacy_accepted: false,
                });

                document.getElementById("contractFile").value = "";
                setClosed(false);
                return;
            }

        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message || t("contract.error")
            );

            setMessageType("error");
            setClosed(false);
        } finally {
            setLoading(false);
        }
    };


    return (
        <>
            <main className="contract-main">
                <section className="hero-section d-flex align-items-center">
                    <div className="col"></div>
                    <div className="col-12 col-lg-11 hero-text d-flex flex-column align-items-center text-center">
                        <h3>{t("contract.hero-title")}</h3>
                        <h1>{t("contract.hero-heading")}</h1>
                        <p>{t("contract.hero-description")}</p>
                    </div>
                    <div className="col"></div>
                </section>

                <section className="help-section">
                    <h3>{t("contract.help-title")}</h3>
                    <div className="d-flex flex-wrap align-items-center justify-content-between items">
                        {contractItems.map((item, index) => {
                            return (
                                <div key={index} className="d-flex flex-column align-items-center item">
                                    <i className={item.icon}></i>
                                    <div className="item-name">{item.title}</div>
                                    <p className="item-description">{item.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </section>

                <section className="form-section">
                    <h5 className="text-center">{t("contract.form-heading")}</h5>
                    <p className="text-center">{t("contract.form-description")}</p>
                    <form onSubmit={handleSubmit} className="w-75 m-auto" method="post" encType="multipart/form-data">
                        <div>
                            <div id="type" className="d-flex">
                                <button type="button" className={`request-type-btn ${formData.request_type === "draft" ? "active" : ""}`} onClick={() => handleRequestType("draft")}><i className="bi bi-pencil-square"></i> {t("contract.draft")}</button>
                                <button type="button" className={`request-type-btn ${formData.request_type === "review" ? "active" : ""}`} onClick={() => handleRequestType("review")}><i className="bi bi-search"></i> {t("contract.review")}</button>
                            </div>
                        </div>
                        <div className="d-flex justify-content-between">
                            <input type="text" className="col-7 input" placeholder={t("contact.form-name")} name="full_name" value={formData.full_name} onChange={(e) => handleChange(e)}></input>
                            <input type="text" className="col-4 input" placeholder={t("contact.form-age")} name="age" value={formData.age} onChange={(e) => handleChange(e)}></input>
                        </div>
                        <PhoneInput international inputComponent={LocalizedPhoneInput} className={`international-phone-input col-12 ${isArabic ? "rtl" : "ltr"}`} defaultCountry="EG" placeholder={isArabic ? "رقم الهاتف" : "Phone Number"} value={formData.phone} onChange={(value) => setFormData((prev) => ({ ...prev, phone: value || "", }))} />
                        <input type="text" className="col-12 input" placeholder={t("contract.otherParty")} name="other_party" value={formData.other_party} onChange={(e) => handleChange(e)}></input>
                        <textarea rows={4} className="col-12 input" placeholder={t("contract.details")} name="details" value={formData.details} onChange={(e) => handleChange(e)}></textarea>
                        <div className="file-div d-flex justify-content-center">
                            <label htmlFor="contractFile" className="d-flex align-items-center contract-upload mb-0">
                                <i className="bi bi-paperclip"></i>
                                <div className="upload-text d-flex flex-column">
                                    <span>{formData.attachment ? formData.attachment.name : t("contract.uploadHint")}</span>
                                    {!formData.attachment && (<small>{t("contract.uploadType")}</small>)}
                                </div>
                            </label>
                            <input type="file" id="contractFile" name="attachment" accept=".pdf,.doc,.docx" onChange={handleChange} hidden />
                        </div>
                        <div className="d-flex check align-items-center">
                            <input type="checkbox" id="agreement" name="privacy_accepted" checked={formData.privacy_accepted} onChange={(e) => handleChange(e)}></input>
                            <label htmlFor="agreement">{t("contract.privacy")}</label>
                        </div>
                        <button type="submit" className="col-12 submit" disabled={loading}>{loading ? t("contract.submitting") : t("contract.submit")}</button>
                    </form>
                </section>

                <section className="what-section text-center">
                    <h3>{t("contract.what-happens-title")}</h3>
                    <div className="d-flex flex-wrap justify-content-center services">
                        {whatItems.map((item, index) => {
                            return (
                                <div key={index} className="d-flex flex-column align-items-center service">
                                    <div className="number">{item.number}</div>
                                    <div className="service-name">{item.title}</div>
                                    <div className="service-description">{item.description}</div>
                                </div>
                            )
                        })}
                    </div>
                </section>
            </main>

            {!closed ?
                <div className="d-flex justify-content-center align-items-center overlay">
                    <div className="msg text-center">
                        {message === "Please accept the privacy policy" || message === "يجب الموافقة على سياسة الخصوصية" ? <i className="bi bi-info-circle"></i>
                            : message === "Your contract request has been submitted successfully." || message === "تم إرسال طلبك بنجاح، وسيتواصل معك المكتب في أقرب وقت." ? <i className="bi bi-check-circle-fill"></i>
                                : <i className="bi bi-exclamation-circle"></i>}
                        <div className="text-center">{message}</div>
                        <button onClick={() => setClosed(true)}>{isArabic ? "حسنا" : "Ok"}</button>
                    </div>
                </div> : ""}
        </>
    )
}
export default ContractDrafting;