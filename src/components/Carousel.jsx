import React, { useContext, useEffect } from "react";
import { DataContext } from "../context/DataContext";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SlickSlider from "react-slick";


const Slider = SlickSlider.default || SlickSlider;

const Carousel = () => {
  const {data, fetchAllProducts } = useContext(DataContext);

  useEffect(() => {
    fetchAllProducts();
  }, []);


const SamplePrevArrow = (props) => {
  const {className, style, onClick} = props;
  return 
}
  var settings = {
    dots: false,
    autoplay:true,
    autoplaySpeed:2000,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow to="next"/>,
    prevArrow: <SamplePrevArrow to="prev" />,
  };
  return (
    <div>
      <Slider {...settings}>
        {
          data?.slice(0,7)?.map((item,index)=>{
            return(
            <div
              key={index}
              className="bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] -z-10"
            >
              <div className="flex gap-10 justify-center h-[600px] items-center px-4">
                <div className="space-y-6">
                  <h3 className="text-red-500 font-semibold font-sans text-sm">Powering Your World with the best in Electronics.</h3>
                  <h1 className="text-4xl font-bold uppercase line-clamp-3 md:w-[500px] text-white">{item.title}</h1>
                  <p className="md-w-[500px] line-clamp-3 text-gray-400 pr-7">{item.description}</p>
                  <button className="bg-gradient-to-r from-red-500 to-purple-500 md:w-[500px] text-white px-3 py rounded-md cursor-pointer mt-2 ">Shop Now</button>
                </div>
                <div>
                  <img src={item.image} alt={item.title} className="rounded-full w-[550px] hover:scale-105 transition-all shadow-2xl shadow-red-400" />
                </div>
              </div>
            </div>
            )
          })
        }
        <div>
          <h3>1</h3>
        </div>
      </Slider>
    </div>
  );
};
export default Carousel;


