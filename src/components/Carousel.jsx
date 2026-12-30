import React, { useContext, useEffect } from "react";
import { DataContext } from "../context/DataContext";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SlickSlider from "react-slick";
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";
import Category from "./Category";

const Slider = SlickSlider.default || SlickSlider;

// Previous Arrow
const SamplePrevArrow = ({ className, style, onClick }) => {
  return (
    <button
      type="button"
      aria-label="Previous slide"
      onClick={onClick}
      className={`${className} carousel-arrow carousel-prev`}
      style={style}
    >
      <AiOutlineArrowLeft />
    </button>
  );
};

// Next Arrow
const SampleNextArrow = ({ className, style, onClick }) => {
  return (
    <button
      type="button"
      aria-label="Next slide"
      onClick={onClick}
      className={`${className} carousel-arrow carousel-next`}
      style={style}
    >
      <AiOutlineArrowRight />
    </button>
  );
};




const Carousel = () => {
  const { data, fetchAllProducts } = useContext(DataContext);

  useEffect(() => {
    fetchAllProducts();
  }, [fetchAllProducts]);

  const settings = {
    dots: false,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: true,
    adaptiveHeight: false,
    prevArrow: <SamplePrevArrow />,
    nextArrow: <SampleNextArrow />,
  };

  return (
    <section className="carousel-container">
      <Slider {...settings}>
        {data?.slice(0, 7)?.map((item, index) => (
          <div key={item.id || index}>
            <div className="bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e]">
              <div className="max-w-[1400px] mx-auto min-h-[520px] lg:h-[520px] flex flex-col md:flex-row items-center justify-between gap-8 px-8 md:px-16 py-12 md:py-8">
                {/* LEFT CONTENT */}
                <div className="w-full md:w-1/2 flex flex-col items-start gap-5 text-center md:text-left">
                  <span className="text-red-400 font-semibold text-sm md:text-base tracking-wider">
                    POWERING YOUR WORLD WITH THE BEST IN ELECTRONICS
                  </span>

                  <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-tight line-clamp-2">
                    {item.title}
                  </h1>

                  <p className="text-gray-300 text-sm md:text-base leading-7 line-clamp-3 max-w-[520px]">
                    {item.description}
                  </p>

                  <button className="bg-gradient-to-r from-red-500 to-purple-500 hover:from-red-600 hover:to-purple-600 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg">
                    Shop Now
                  </button>
                </div>

                {/* RIGHT IMAGE */}
                <div className="w-full md:w-1/2 flex justify-center items-center">
                  <div className="relative w-full max-w-[480px] h-[260px] sm:h-[330px] md:h-[380px] flex items-center justify-center">
                    {/* Background Glow */}
                    <div className="absolute w-[70%] h-[70%] rounded-full bg-purple-500/20 blur-3xl"></div>

                    <img
                      src={item.image}
                      alt={item.title}
                      className="relative z-10 w-full h-full object-contain drop-shadow-2xl transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
      <Category/>
    </section>
  );
};
export default Carousel;
