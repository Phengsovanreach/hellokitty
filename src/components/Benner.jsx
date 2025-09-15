import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Keyboard, Pagination, Navigation } from "swiper/modules";

export default function Benner() {
  return (
    <>
      <Swiper
        spaceBetween={30}
        keyboard={{ enabled: true }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Keyboard, Pagination, Navigation]}
        className="mySwiper"
        breakpoints={{
          320: { slidesPerView: 1 }, // Mobile
          640: { slidesPerView: 2 }, // Small tablets
          1024: { slidesPerView: 3 }, // Laptops
          1440: { slidesPerView: 4 }, // Larger screens
        }}
      >
        <SwiperSlide className="p-10 text-center bg-pink-200">
          Slide 1
        </SwiperSlide>
        <SwiperSlide className="p-10 text-center bg-blue-200">
          Slide 2
        </SwiperSlide>
        <SwiperSlide className="p-10 text-center bg-green-200">
          Slide 3
        </SwiperSlide>
        <SwiperSlide className="p-10 text-center bg-yellow-200">
          Slide 4
        </SwiperSlide>
        <SwiperSlide className="p-10 text-center bg-purple-200">
          Slide 5
        </SwiperSlide>
        <SwiperSlide className="p-10 text-center bg-red-200">
          Slide 6
        </SwiperSlide>
        <SwiperSlide className="p-10 text-center bg-gray-200">
          Slide 7
        </SwiperSlide>
        <SwiperSlide className="p-10 text-center bg-teal-200">
          Slide 8
        </SwiperSlide>
        <SwiperSlide className="p-10 text-center bg-orange-200">
          Slide 9
        </SwiperSlide>
      </Swiper>
    </>
  );
}
