import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import bgHero from "../images/bg_hero.jpg"
import logo from "../images/logo.jpg"

import hero1 from "../images/hero1.jpg";
import hero2 from "../images/hero2.jpg";
import hero3 from "../images/hero3.jpg";
import hero4 from "../images/hero4.jpg";
import hero5 from "../images/hero5.jpg";


const images = [
  {
    image: hero1,
    title: "heroSlides.plastering"
  },
  {
    image: hero2,
    title: "heroSlides.finishing"
  },
  {
    image: hero3,
    title: "heroSlides.painting"
  },
  {
    image: hero4,
    title: "heroSlides.drywall"
  },
  {
    image: hero5,
    title: "heroSlides.tiles"
  }
];


function Hero() {

  const [current, setCurrent] = useState(0);

  const { t } = useTranslation();


  useEffect(() => {

    const slider = setInterval(() => {

      setCurrent((prev) => (prev + 1) % images.length);

    }, 5000);


    return () => clearInterval(slider);

  }, []);



  return (

    <section className="hero" style={{backgroundImage: `url(${bgHero})`}}>
      <div className="hero-text">

        <div className="logoinhero">
          <span>ADELL GROUP</span>
          <img src={logo} alt="" />
        </div>
        <h1>
          {t("hero.title")}
        </h1>


        <a href="#contact">

          <button>
            {t("hero.button")}
          </button>

        </a>


      </div>



      <div className="hero-image">


        {images.map((item, index) => (

          <div
            key={index}
            className={
              index === current
              ? "slide active"
              : "slide"
            }
          >

            <img
              src={item.image}
              alt={t(item.title)}
            />


            <div className="image-overlay"></div>


            <div className="slide-title">

              {t(item.title)}

            </div>


          </div>

        ))}


      </div>


    </section>

  );

}


export default Hero;