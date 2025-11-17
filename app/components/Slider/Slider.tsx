import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, Scrollbar } from 'swiper/modules'; 
import "swiper/css";
import "swiper/css/pagination"; 
import Image from "next/image";

import benefitsImg from "../../../public/benefitsImg.png";
import bigPicImg from "../../../public/Big-pic-mage.png";
import connectImg from "../../../public/connectImg.png";
import QuoteImg from "../../../public/QuoteImg.png";

export default function Slider() {
  const images = [benefitsImg, bigPicImg, connectImg, QuoteImg];

  return (
    <div className=" w-full h-[400px] md:h-[600px] relative rounded-2xl overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination]} 
        spaceBetween={0}
        slidesPerView={2}
        loop={true}
        autoplay={{ delay: 3000 }}
        
        pagination={{ el: '.my-pagination', clickable: true ,}}
          grabCursor={true}
  simulateTouch={true}
  touchRatio={1}

        className="h-full"
        
      >
        {images.map((img, index) => (
          <SwiperSlide key={index} className="h-full relative">
          
             {({ isActive, isPrev, isNext }) => (
                 <Image
              src={img}
              alt={`Slide ${index + 1}`}
              fill
              className={`${isActive  && "bg-green-950"}`}
              priority
            />
     
  )}
          </SwiperSlide>
        ))}
          <div className="custom-prev">⬅️</div>
  <div className="custom-next">➡️</div>
  
      </Swiper>
      
    </div>
    
  );
}
