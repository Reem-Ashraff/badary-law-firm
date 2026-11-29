import React from "react";
import "./about.css";
import { useTranslation } from "react-i18next";
import aboutEn from "../../locates/en/about.json";
import aboutAr from "../../locates/ar/about.json";
import { Link } from "react-router-dom/cjs/react-router-dom";

const About = () => {

    const { t } = useTranslation();
    const areas = document.documentElement.lang === "ar" ? aboutAr.areas : aboutEn.areas;
    const services = document.documentElement.lang === "ar" ? aboutAr.services : aboutEn.services;
    const commitments = document.documentElement.lang === "ar" ? aboutAr.commitments : aboutEn.commitments;

    return (
        <>
            <main className="about-main">
                <section className="hero-section d-flex align-items-center">
                    <div className="col"></div>
                    <div className="col-12 col-lg-10 hero-text d-flex flex-column align-items-center text-center">
                        <h3>{t("about.hero-title")}</h3>
                        <h1>{t("about.hero-heading")}</h1>
                        <p>{t("about.hero-description")}</p>
                    </div>
                    <div className="col"></div>
                </section>

                <section className="who-section d-flex justify-content-between">
                    <div className="col-12 col-lg-10 col-xl-8">
                        <h3>{t("about.who-title")}</h3>
                        <h5>{t("about.who-heading")}</h5>
                        <p>{t("about.who-description1")}</p>
                        <p>{t("about.who-description2")}</p>
                    </div>
                </section>

                <section className="commitment-section text-center">
                    <h3>{t("about.commitment-title")}</h3>
                    <h5>{t("about.commitment-heading")}</h5>
                    <div className="d-flex flex-wrap align-items-center justify-content-between commitments">
                        {commitments.map((commitment, index) => {
                            return (
                                <div key={index} className="d-flex flex-column align-items-center commitment">
                                    <i className={commitment.icon}></i>
                                    <div className="commitment-name">{commitment.name}</div>
                                    <div className="commitment-description">{commitment.description}</div>
                                </div>
                            )
                        })}
                    </div>
                </section>

                <section className="what-section">
                    <h3>{t("about.what-title")}</h3>
                    <h5>{t("about.what-heading")}</h5>
                    <p>{t("about.what-description")}</p>
                    <div className="subtitle">{t("about.services-title")}</div>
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
                    <div className="subtitle">{t("about.areas-title")}</div>
                    <div className="d-flex flex-wrap align-items-center justify-content-between areas">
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

                <section className="purpose-section text-center">
                    <div>
                        <h3>{t("about.philosophy-title")}</h3>
                        <h5>{t("about.philosophy-heading")}</h5>
                        <p>{t("about.philosophy-description")}</p>
                    </div>
                </section>

                <section className="philosophy-section">
                    <div>
                        <h3>{t("about.purpose-title")}</h3>
                        <h5>{t("about.purpose-heading")}</h5>
                        <p>{t("about.purpose-description")}</p>
                    </div>
                </section>

                <section className="about-contact-section text-center">
                    <h3>{t("about.contact-title")}</h3>
                    <h5>{t("about.contact-heading")}</h5>
                    <Link to="/contact" className="link"><button className="">{t("about.contact-btn")}</button></Link>
                </section>
            </main>
        </>
    )
}
export default About;