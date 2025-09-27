import React, { useState } from "react";
import Slider from "react-slick";
import img1 from "../assets/1.png";
import img2 from "../assets/2.png";
import img3 from "../assets/3.png";
import img4 from "../assets/4.png";
import img5 from "../assets/5.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const slides = [
  {
    image: img1,
    text: "UPSC journey begins with small steps but huge dreams.",
  },
  {
    image: img2,
    text: "Long nights, early mornings — every second counts.",
  },
  {
    image: img3,
    text: "Facing failures is part of the preparation, not the end.",
  },
  {
    image: img4,
    text: "Discipline and consistency define a true aspirant.",
  },
  {
    image: img5,
    text: "The struggle today becomes tomorrow’s success story.",
  },
];

const HeroSlides = () => {
  const [current, setCurrent] = useState(0);

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 1500, // slow transition
    slidesToShow: 1,
    slidesToScroll: 1,
    beforeChange: (_, next) => setCurrent(next),
    customPaging: (i) => (
      <div
        className={`transition-all duration-500 ${
          current === i
            ? "w-6 h-2 rounded-md bg-primary"
            : "w-2 h-2 rounded-full bg-gray-400"
        }`}
      />
    ),
    dotsClass: "slick-dots custom-dots",
  };

  return (
    <div className="relative w-full h-[300px] overflow-hidden rounded-2xl">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="relative">
            <img
              src={slide.image}
              alt={slide.text}
              className="w-full h-[300px] object-cover rounded-2xl"
            />
            {/* Text overlay */}
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <h2
                className={`text-white text-2xl md:text-4xl font-bold text-center px-6 transition-all duration-1000 ${
                  current === index
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-5"
                }`}
              >
                {slide.text}
              </h2>
            </div>
          </div>
        ))}
      </Slider>

      {/* dots ko image ke andar neeche fix karna */}
      <style>{`
  .custom-dots {
    position: absolute !important;
    bottom: 15px;
    width: 100%;             /* image ke width ke hisaab se align hoga */
    display: flex !important;
    justify-content: center; /* center within image */
    gap: 8px;
    padding: 0;
    margin: 0;
    list-style: none;
  }
  .custom-dots li {
    margin: 0;
  }
`}</style>

    </div>
  );
};

export default HeroSlides;
