// import Swiper core and required modules
import {
    Navigation,
    Pagination,
    Scrollbar,
    A11y,
    Autoplay,
} from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import TutorialsCard from "./TutorialsCard";
const Slider = ({ slidesPerView, spaceBetween, slidesData }) => {
    return (
        <Swiper
            // install Swiper modules
            modules={[Navigation, Pagination, Autoplay, A11y]}
            spaceBetween={spaceBetween}
            slidesPerView={slidesPerView}
            speed={400}
            autoplay={{
                delay: 4000,
                disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            breakpoints={{
                0: {
                    slidesPerView: 1,
                },
                640: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: slidesPerView,
                },
            }}
            onSwiper={(swiper) => console.log(swiper)}
            onSlideChange={() => console.log("slide change")}
        >
            {slidesData.map((item) => {
                return (
                    <SwiperSlide>
                        <TutorialsCard {...item} />
                    </SwiperSlide>
                );
            })}
        </Swiper>
    );
};

export default Slider;

// export default () => {
//   return (

//   );
// };
