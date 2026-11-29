import React from "react";
import "./services.css";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom/cjs/react-router-dom";
import servicesEn from "../../locates/en/services.json";
import servicesAr from "../../locates/ar/services.json";

const Services = () => {

    const { t } = useTranslation();
    const areas = document.documentElement.lang === "ar" ? servicesAr.areas : servicesEn.areas;
    const services = document.documentElement.lang === "ar" ? servicesAr.services : servicesEn.services;
    const items = document.documentElement.lang === "ar" ? servicesAr.items : servicesEn.items;
    const commitments = document.documentElement.lang === "ar" ? servicesAr.commitments : servicesEn.commitments;

    return (
        <>
            <main className="services-main">
                <section className="hero-section d-flex align-items-center">
                    <div className="col"></div>
                    <div className="col-12 col-lg-11 hero-text d-flex flex-column align-items-center text-center">
                        <h3>{t("services.hero-title")}</h3>
                        <h1>{t("services.hero-heading")}</h1>
                        <p>{t("services.hero-description")}</p>
                    </div>
                    <div className="col"></div>
                </section>

                <section className="area-section">
                    <h3>{t("services.areas-title")}</h3>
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
                    <h3>{t("services.services-title")}</h3>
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

                <section className="help-section text-center">
                    <h3>{t("services.help-title")}</h3>
                    <div className="d-flex flex-wrap justify-content-center services">
                        {items.map((item, index) => {
                            return (
                                <div key={index} className="d-flex flex-column align-items-center service">
                                    <div className="number">{item.number}</div>
                                    <div className="service-name">{item.title}</div>
                                </div>
                            )
                        })}
                    </div>
                </section>

                <section className="commitment-section">
                    <h3>{t("services.commitment-title")}</h3>
                    <div className="d-flex flex-wrap align-items-center justify-content-between commitments">
                        {commitments.map((commitment, index) => {
                            return (
                                <div key={index} className="d-flex flex-column align-items-center commitment">
                                    <i className={commitment.icon}></i>
                                    <div className="commitment-name">{commitment.name}</div>
                                </div>
                            )
                        })}
                    </div>
                </section>

                <section className="services-contact-section text-center">
                    <h3>{t("services.cta-title")}</h3>
                    <h5>{t("services.cta-heading")}</h5>
                    <Link to="/contact" className="link"><button className="">{t("services.cta-btn")}</button></Link>
                </section>
            </main>
        </>
    )
}
export default Services;