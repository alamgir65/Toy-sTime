import React, { use } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const sliderPromise = fetch("/slides.json").then((res) => res.json());

const SwiperSlider = () => {
    const slides = use(sliderPromise);

    return (
        <div className="w-full h-[90vh]">
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 4500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                loop={true}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div
                            className="relative w-full h-[90vh] flex items-center justify-center text-center text-white overflow-hidden"
                            style={{
                                backgroundImage: `url(${slide.image})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}
                        >
                            <div className="absolute inset-0 bg-black/10 transition-opacity duration-700"></div>

                            <div className="relative z-10 max-w-2xl px-4 animate-fadeInUp">
                                <h2 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                                    {slide.title}
                                </h2>
                                <p className="text-lg md:text-2xl mb-6 opacity-90">
                                    {slide.subtitle}
                                </p>
                                <button className="px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-semibold
                                                    hover:scale-105 transition-transform shadow-lg
                                                    animate-fadeIn delay-200">
                                    {slide.buttonText}
                                </button>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default SwiperSlider;
