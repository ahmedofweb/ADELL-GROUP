import { useTranslation } from "react-i18next";

function Contact() {

  const { t } = useTranslation();

  return (
    <section id="contact" className="contact">

      <div className="contact-content">

        <div className="company-info">

          <h2>
            ADELL GROUP LV
          </h2>

          <p>
            {t("contact.companyType")}
          </p>

        </div>


        <div className="contact-details">

          <p>
            +371 256 77156
          </p>

          <p>
            dilshodkamoljonov@gmail.com
          </p>

          <p>
            Riga, Latvia
          </p>

        </div>

      </div>


      <div className="moving-company">

      <div className="moving-wrapper">

        <div className="moving-text">
          SIA ADELL GROUP LATVIJA
        </div>

        <div className="moving-text">
          SIA ADELL GROUP LATVIJA
        </div>

</div>

      </div>


    </section>
  );
}

export default Contact;