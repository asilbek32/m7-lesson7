import { useState } from "react";
import "./App.css";
import i18next from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";

i18next.use(initReactI18next).init({
  resources: {
    uzb: {
      translation: {
        welcome: "Xush kelibsiz",
        description: "Bu mening birinchi i18next dasturim",
      },
    },
    rus: {
      translation: {
        welcome: "Добро пожаловать",
        description: "Это мое первое приложение i18next",
      },
    },  
    eng: {
      translation: {
        welcome: "Welcome",
        description: "This is my first i18next application",
      },
    },  
  },
  lan: "uzb",
  fallbackLng: "uzb",
});

function App() {
const {t} = useTranslation();
  return (
    <div>
      <h1>{t('welcome')}</h1>
      <p>{t('description')}</p>
    </div>
  );
}

export default App;
