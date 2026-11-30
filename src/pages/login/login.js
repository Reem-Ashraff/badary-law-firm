import React from "react";
import "./login.css";
import { useTranslation } from "react-i18next";
import Logo from "../../assets/logo.PNG"

const Login = () => {

    const { t, i18n } = useTranslation();

    const changeLanguage = () => {
        const lang = i18n.language === "ar" ? "en" : "ar";

        i18n.changeLanguage(lang);
        localStorage.setItem("language", lang);
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = lang;
    };

    return (
        <>
            <main className="login-main d-flex flex-column align-items-center justify-content-center text-center">
                <img src={Logo} className="logo" alt="img"></img>
                <div className="head">
                    <h1>{t("dashboard.name")}</h1>
                    <h2>{t("dashboard.description")}</h2>
                </div>
                <h3>{t("dashboard.form-description")}</h3>
                <form method="post">
                    <input type="text" className="col-12 input" placeholder={t("dashboard.email")}></input>
                    <input type="text" className="col-12 input" placeholder={t("dashboard.password")}></input>
                    <button type="submit" className="col-12">{t("dashboard.btn")}</button>
                </form>
            </main>
            <button onClick={changeLanguage} className="lang-btn">{t("header.language")} <i className="bi bi-globe"></i></button>
        </>
    )
}
export default Login;