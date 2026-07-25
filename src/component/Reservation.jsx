import { useTranslation } from "react-i18next";
import { useState } from "react";
import { SiGooglemessages } from "react-icons/si";
import reservationBg from "../images/reservationBg.jpg";

function Reservation() {
  const { t } = useTranslation();

  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    formData.append(
      "access_key",
      import.meta.env.VITE_WEB3FORMS_KEY
    );

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setSent(true);

      event.target.reset();
      /*setName("")*/

    } else {
      alert("Something went wrong. Please try again.");
      console.error(data);
    }
  };

  return (
    <section
      id="reservation"
      className="reservation"
      style={{ backgroundImage: `url(${reservationBg})` }}
    >
      <div className="reservation-info">
        <h2>
          {t("reservation.title")} <SiGooglemessages />
        </h2>

        <p>{t("reservation.description")}</p>
      </div>

      {!sent ? (
        <form className="reservation-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder={t("reservation.name")}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder={t("reservation.phone")}
            required
          />

          <select
            name="service"
            required
            defaultValue=""
          >
            <option value="" disabled>
              {t("reservation.selectService")}
            </option>

            <option>{t("services.plastering.title")}</option>

            <option>{t("services.putty.title")}</option>

            <option>{t("services.painting.title")}</option>

            <option>{t("services.drywall.title")}</option>

            <option>{t("services.tiles.title")}</option>
          </select>

          <input
            type="email"
            name="email"
            placeholder={t("reservation.email")}
            required
          />

          <textarea
            name="message"
            placeholder={t("reservation.message")}
            rows="4"
            required
          />

          <button type="submit">
            {t("reservation.button")}
          </button>
        </form>
      ) : (
        <div className="reservation-success">

          <div className="reservation-success-check">
            ✓
          </div>

          <h2>
            {t("reservation.received")} {name}
          </h2>

       

        </div>
      )}
    </section>
  );
}

export default Reservation;