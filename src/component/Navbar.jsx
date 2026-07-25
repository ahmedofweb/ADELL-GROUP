import logo from "../images/logo.jpg";
import "flag-icons/css/flag-icons.min.css";
import { useTranslation } from "react-i18next";
import { useState } from "react";


function Navbar() {

  const { t, i18n } = useTranslation();

  const [menuOpen, setMenuOpen] = useState(false);


  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    setMenuOpen(false);
  };


  const closeMenu = () => {
    setMenuOpen(false);
  };


  return (
    <nav className="navbar">


      <div className="logo">
        <img src={logo} alt="SIA ADELL GROUP LV" />
      </div>



      {/* HAMBURGER BUTTON */}

      <button
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>



      <div className={`navbar-content ${menuOpen ? "open" : ""}`}>



        <ul>

          <li>
            <a href="#about" onClick={closeMenu}>
              {t("navbar.about")}
            </a>
          </li>


          <li>
            <a href="#services" onClick={closeMenu}>
              {t("navbar.services")}
            </a>
          </li>


          <li>
            <a href="#portfolio" onClick={closeMenu}>
              {t("navbar.portfolio")}
            </a>
          </li>


          <li>
            <a href="#reservation" onClick={closeMenu}>
              {t("navbar.availability")}
            </a>
          </li>


          <li>
            <a href="#contact" onClick={closeMenu}>
              {t("navbar.contact")}
            </a>
          </li>


        </ul>



        <div className="languages">


          <button
            className={i18n.resolvedLanguage === "lv" ? "active" : ""}
            onClick={() => changeLanguage("lv")}
          >
            <span className="fi fi-lv"></span>
          </button>



          <button
            className={i18n.resolvedLanguage === "ru" ? "active" : ""}
            onClick={() => changeLanguage("ru")}
          >
            <span className="fi fi-ru"></span>
          </button>



          <button
            className={i18n.resolvedLanguage === "en" ? "active" : ""}
            onClick={() => changeLanguage("en")}
          >
            <span className="fi fi-us"></span>
          </button>


        </div>


      </div>


    </nav>
  );
}


export default Navbar;