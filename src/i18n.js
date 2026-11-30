import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enHeader from "./locates/en/header.json";
import enHome from "./locates/en/home.json";
import enAbout from "./locates/en/about.json";
import enContact from "./locates/en/contact.json";
import enFooter from "./locates/en/footer.json";
import enServices from "./locates/en/services.json";
import enContract from "./locates/en/contract.json";
import enDashoard from "./locates/en/dashboard.json";

import arHeader from "./locates/ar/header.json";
import arHome from "./locates/ar/home.json";
import arAbout from "./locates/ar/about.json";
import arContact from "./locates/ar/contact.json";
import arFooter from "./locates/ar/footer.json";
import arServices from "./locates/ar/services.json";
import arContract from "./locates/ar/contract.json";
import arDashboard from "./locates/ar/dashboard.json";

const currentLanguage =
  localStorage.getItem("language") || "ar";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          header: enHeader,
          home: enHome,
          about: enAbout,
          contact: enContact,
          footer: enFooter,
          services: enServices,
          contract: enContract,
          dashboard: enDashoard
        },
      },

      ar: {
        translation: {
          header: arHeader,
          home: arHome,
          about: arAbout,
          contact: arContact,
          footer: arFooter,
          services: arServices,
          contract: arContract,
          dashboard: arDashboard
        },
      },
    },

    lng: currentLanguage,
    fallbackLng: "en",

    interpolation: {
      escapeValue: false,
    },
  });

document.documentElement.lang = currentLanguage;
document.documentElement.dir =
  currentLanguage === "ar" ? "rtl" : "ltr";

export default i18n;