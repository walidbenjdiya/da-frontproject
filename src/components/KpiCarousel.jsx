import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import KpiCard from "./KpiCard";

export default function KpiCarousel({ kpis }) {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      spaceBetween={20}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      style={{ paddingBottom: "40px" }}
    >
      {kpis.map((kpi, i) => (
        <SwiperSlide key={i}>
          <KpiCard {...kpi} delay={0} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
