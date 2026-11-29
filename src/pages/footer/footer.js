import React from "react";
import "./footer.css";
import { useTranslation } from "react-i18next";
import Logo from "../../assets/logo.PNG"
import contactEn from "../../locates/en/contact.json";
import contactAr from "../../locates/ar/contact.json";
import { Link } from "react-router-dom/cjs/react-router-dom";

const Footer = () => {

    const { t } = useTranslation();
    const locations = document.documentElement.lang === "ar" ? contactAr.locations : contactEn.locations;

    return (
        <>
            <footer className="d-flex flex-wrap">
                <div className="col-12 col-lg-5 info-div">
                    <div className="d-flex align-items-center head">
                        <div className="logo"><img src={Logo} className="w-100 h-auto" alt="logo" /></div>
                        <div>
                            <h2 className="mb-0">{t("footer.name")}</h2>
                            <h5 className="mb-0">{t("footer.head")}</h5>
                        </div>
                    </div>
                    <div className="footer-description">{t("footer.description1")}</div>
                    <div className="footer-description">{t("footer.description2")}</div>
                </div>

                <div className="col-12 col-lg-3 links-div">
                    <h4>{t("footer.links")}</h4>
                    <ul className="d-flex flex-row flex-lg-column">
                        <Link to="/home" className="link"><li>{t("footer.home")}</li></Link>
                        <Link to="/about" className="link"><li>{t("footer.about")}</li></Link>
                        <Link to="/services" className="link"><li>{t("footer.services")}</li></Link>
                        <Link to="/contract-drafting" className="link"><li>{t("footer.contract")}</li></Link>
                        <Link to="/contact" className="link"><li>{t("footer.contact")}</li></Link>
                    </ul>
                </div>

                <div className="col-12 col-lg contact-div">
                    <h4>{t("footer.contact-head")}</h4>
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
                </div>
            </footer>
        </>
    )
}
export default Footer;