import finishedinterior from "../images/finishedinterior.jpg"
import { useTranslation } from "react-i18next";

function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="section">
      <h2>{t("about.title")}</h2>

      <div className="aboutsection">
        <p>{t("about.description")}</p>
        <img src={finishedinterior} alt="" />
      </div>
    </section>
  );
}

export default About;