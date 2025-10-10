import React, { useState, useRef, useEffect } from "react";
import st from "./LanguageSwitcher.module.scss";
import i18n from "../../../shared/config/i18n/i18n";

const languages = [
  { code: "en", label: "English" },
  { code: "ru", label: "Русский" },
];

export const LanguageSwitcher: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("en");
  const ref = useRef<HTMLDivElement>(null);

  const toggleOpen = () => setOpen((prev) => !prev);

  const handleSelect = (code: string) => {
    setCurrentLang(code);
    i18n.changeLanguage(code);
    setOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className={st.langSwitcher} ref={ref}>
      <button className={st.button} onClick={toggleOpen}>
        🌐 {languages.find((l) => l.code === currentLang)?.label}
      </button>

      {open && (
        <ul className={st.menu}>
          {languages.map((lang) => (
            <li
              key={lang.code}
              className={`${st.item} ${
                lang.code === currentLang ? st.active : ""
              }`}
              onClick={() => handleSelect(lang.code)}
            >
              {lang.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
