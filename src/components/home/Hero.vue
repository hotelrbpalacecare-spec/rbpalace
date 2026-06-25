<template>
  <div class="hero-wrap full-height dark-bg hidden-content">
    <Swiper
      :modules="[Navigation, Pagination, Parallax]"
      class="fs-slider full-height"
      spaceBetween="0"
      slidesPerView="1"
      loop
      autoplay="{{ delay: 5000, disableOnInteraction: false }}"
      parallax
      :pagination="{ clickable: true, el: '.tcs-pagination' }"
    >
      <!-- navigation -->
      <!-- Slide 1 -->
      <SwiperSlide>
        <div class="fs-slider-item hidden-content p-3">
          <div
            class="bg"
            :style="{ backgroundImage: 'url(images/newBanquet/IMG_9800.jpeg)' }"
            data-swiper-parallax="40%"
          ></div>
          <div class="overlay overlay-bold"></div>
          <div class="hero-title-container">
            <div class="section-title">
              <h4>Enjoy your time in our Hotel with pleasure.</h4>
              <h2>Welcome to Hotel R.B. Palace</h2>
              <div class="section-separator">
                <span><i class="fa-thin fa-gem"></i></span>
              </div>
              <a href="#sec2" class="stg_link custom-scroll-link"
                >Start Explore</a
              >
            </div>
          </div>
        </div>
      </SwiperSlide>

      <!-- Slide 2 -->
      <SwiperSlide>
        <div class="fs-slider-item hidden-content">
          <div
            class="bg"
            :style="{ backgroundImage: 'url(images/newBanquet/IMG_9807.jpeg)' }"
            data-swiper-parallax="40%"
          ></div>
          <div class="overlay"></div>
          <div class="hero-title-container">
            <div class="section-title">
              <h4>Enjoy your time in our Hotel with pleasure.</h4>
              <h2>A New Vision Of Comfort</h2>
              <div class="section-separator">
                <span><i class="fa-thin fa-gem"></i></span>
              </div>
              <a href="/rooms" class="stg_link custom-scroll-link"
                >View Our Rooms</a
              >
            </div>
          </div>
        </div>
      </SwiperSlide>

      <!-- Slide 3 -->
      <SwiperSlide>
        <div class="fs-slider-item hidden-content">
          <div
            class="bg"
            :style="{ backgroundImage: 'url(images/newBanquet/IMG_20231124_173956.jpeg)' }"
            data-swiper-parallax="40%"
          ></div>
          <div class="overlay"></div>
          <div class="hero-title-container">
            <div class="section-title">
              <h4>Enjoy your time in our Hotel with pleasure.</h4>
              <h2>Explore Panorama Room</h2>
              <div class="section-separator">
                <span><i class="fa-thin fa-gem"></i></span>
              </div>
              <a href="/rooms" class="stg_link custom-scroll-link"
                >View Room Details</a
              >
            </div>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination, Parallax } from "swiper/modules";

// Import Swiper styles
import "swiper/swiper-bundle.css";
</script>


<style scoped>
.hero-wrap {
  position: relative;
  height: 100vh;
  overflow: hidden;
}
.fs-slider-item {
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: #fff;
}
.bg {
  position: absolute;
  width: 100%;
  height: 100%;
  background-position: center;
  background-size: cover;
}
.overlay {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.5);
}
.section-title {
  position: relative;
  z-index: 10;
}
.hs_btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
}
.hs_btn_prev {
  left: 20px;
}
.hs_btn_next {
  right: 20px;
}
.tcs-pagination_wrap {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
}
.hero-title-container {
  position: relative;
  z-index: 20;
}
</style>

