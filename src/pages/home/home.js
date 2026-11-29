import React from "react";
import "./home.css";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom/cjs/react-router-dom";
import homeEn from "../../locates/en/home.json";
import homeAr from "../../locates/ar/home.json";

const Home = () => {

    const { t } = useTranslation();
    const areas = document.documentElement.lang === "ar" ? homeAr.areas : homeEn.areas;
    const services = document.documentElement.lang === "ar" ? homeAr.services : homeEn.services;
    const locations = document.documentElement.lang === "ar" ? homeAr.locations : homeEn.locations;

    return (
        <>
            <main className="home-main">
                <section className="hero-section d-flex align-items-center">
                </section>
                <div className="col-12 col-lg-8 d-flex align-items-center hero-text">
                    <div>
                        <h1>{t("home.bold")}</h1>
                        <p>{t("home.description")}</p>
                        <div className="d-flex hero-buttons">
                            <Link to="/services" className="link"><button className="btn1">{t("home.hero-btn1")}</button></Link>
                            <Link to="/contact" className="link"><button className="btn2">{t("home.hero-btn2")}</button></Link>
                        </div>
                    </div>
                </div>

                <section className="home-about-section">
                    <div className="col-12 col-lg-10 col-xl-8">
                        <h3>{t("home.about-title")}</h3>
                        <h5>{t("home.about-heading")}</h5>
                        <p>{t("home.about-description")}</p>
                        <Link to="/about" className="link"><button className="">{t("home.about-btn")}</button></Link>
                    </div>
                </section>

                <section className="area-section text-center">
                    <h3>{t("home.practice-area-title")}</h3>
                    <h5>{t("home.practice-area-heading")}</h5>
                    <p>{t("home.practice-area-description")}</p>
                    <div className="d-flex flex-wrap align-items-center justify-content-center areas">
                        {areas.map((area, index) => {
                            return (
                                <div key={index} className="d-flex flex-column align-items-center area">
                                    <i className={area.logo}></i>
                                    <div className="area-name">{area.name}</div>
                                </div>
                            )
                        })}
                    </div>
                </section>

                <section className="philosophy-section">
                    <h3>{t("home.philosophy-title")}</h3>
                    <h5>{t("home.philosophy-heading")}</h5>
                    <p>{t("home.philosophy-description")}</p>
                </section>

                <section className="home-services-section text-center">
                    <h3>{t("home.services-title")}</h3>
                    <h5>{t("home.services-heading")}</h5>
                    <p>{t("home.services-description")}</p>
                    <div className="d-flex flex-wrap align-items-center justify-content-between services">
                        {services.map((service, index) => {
                            return (
                                <div key={index} className="d-flex flex-column align-items-center service">
                                    <i className={service.logo}></i>
                                    <div className="service-name">{service.name}</div>
                                </div>
                            )
                        })}
                    </div>
                </section>

                <section className="home-location-section">
                    <h3>{t("home.location-title")} <i className="fa-solid fa-scale-balanced"></i></h3>
                    <h5>{t("home.location-heading")}</h5>
                    {locations.map((location, index) => {
                        return (
                            <div key={index} className="d-flex align-items-center location">
                                <i className={location.icon}></i>
                                <div><span>{location.title}</span> {location.location}</div>
                            </div>
                        )
                    })}
                </section>

                <section className="home-contact-section text-center">
                    <h3>{t("home.contact-title")}</h3>
                    <h5>{t("home.contact-heading")}</h5>
                    <Link to="/contact" className="link"><button className="">{t("home.contact-btn")}</button></Link>
                </section>
            </main>
        </>
    )
}
export default Home;