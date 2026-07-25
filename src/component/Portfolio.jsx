import { useTranslation } from "react-i18next";

import work1 from "../videos/work1.MOV";
import work2 from "../videos/work2.MOV";
import work3 from "../videos/work3.MOV";


const works = [
  work1,
  work2,
  work3,
]

function Portfolio() {

  const { t } = useTranslation();

  return (

    <section id="portfolio" className="section">

      <h2>{t("portfolio.title")}</h2>

      <div className="portfolio-slider">

        {works.map((video, index) => (

          <div className="video-card" key={index}>

            <video
              src={video}
              controls
              preload="metadata"
              playsInline
            />

          </div>

        ))}

      </div>

    </section>

  );

}

export default Portfolio;