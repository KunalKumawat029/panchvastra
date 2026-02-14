import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useNavigate } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function HeroSlider() {
  const navigate = useNavigate();

  const slides = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
      link: "/",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb",
      link: "/",
    },
    {
      id: 3,
      image:
        "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTfZzQY5obEBHxfWiybyWj8pi_rGZk9g1lhc3frvZVAff7Ox15ksj-2aj9qnHmEENGaknTdL_qYa0Ek8_neZUYLIkQ6daRyX7u0i9pq6WEAJQOGPCfbrz2ZovYC_6qrRAJt&usqp=CAc",
      link: "/",
    },
  ];

  return (
    <div className="w-full">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        className="h-[500px] md:h-[650px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              onClick={() => navigate(slide.link)}
              className="w-full h-full cursor-pointer"
            >
              <img
                src={slide.image}
                alt="banner"
                className="w-full h-full object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default HeroSlider;
