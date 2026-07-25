import { useTranslation } from "react-i18next";

function Services() {
  const { t } = useTranslation();

  return (
    <section id="services" className="section">
      <h2>{t("services.title")}</h2>

      <div className="services">

        <div className="card">
          <h3>{t("services.plastering.title")}</h3>
          <p>{t("services.plastering.description")}</p>
        </div>

        <div className="card">
          <h3>{t("services.putty.title")}</h3>
          <p>{t("services.putty.description")}</p>
        </div>

        <div className="card">
          <h3>{t("services.painting.title")}</h3>
          <p>{t("services.painting.description")}</p>
        </div>

        <div className="card">
          <h3>{t("services.drywall.title")}</h3>
          <p>{t("services.drywall.description")}</p>
        </div>

        <div className="card">
          <h3>{t("services.tiles.title")}</h3>
          <p>{t("services.tiles.description")}</p>
        </div>

      </div>
    </section>
  );
}

export default Services;