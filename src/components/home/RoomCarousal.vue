<template>
  <!-- section -->
  <div class="content-section dark-bg no-padding py-4 hidden-content">
    <div class="row">
      <div class="st-gallery">
        <div class="section-title">
          <h4>Special Selection</h4>
          <h2>Popular Rooms And Suites</h2>
          <div class="section-separator sect_se_transparent">
            <span><i class="fa-thin fa-gem"></i></span>
          </div>
          <a href="rooms.html" class="stg_link">View All Rooms</a>
        </div>
      </div>
      <div class="col-lg-3"></div>
      <div class="col-lg-9">
        <Swiper
          :slides-per-view="1"
          :space-between="30"
          loop="true"
          pagination="true"
          navigation="true"
          class="rooms-carousel full-height"
        >
          <SwiperSlide v-for="(room, index) in rooms" :key="index">
            <div class="rooms-carousel-item full-height">
              <div class="bg-wrap bg-parallax-wrap-gradien fs-wrapper">
                <div
                  class="bg"
                  :style="{ backgroundImage: `url(${room.image})` }"
                ></div>
              </div>
              <div class="rooms-carousel-item_container">
                <h3>
                  <a href="room-single.html">{{ room.title }}</a>
                </h3>
                <p>{{ room.description }}</p>
                <div class="room-card-details">
                  <ul>
                    <li><i class="fa-light fa-user"></i><span>{{ room.guests }} Guest</span></li>
                    <li><i class="fa-light fa-bed-front"></i><span>{{ room.beds }} Bed</span></li>
                    <li><i class="fa-light fa-bath"></i><span>{{ room.baths }} Bath</span></li>
                  </ul>
                  <div class="grid-item_price">
                    <span>{{ room.price }}/Night</span>
                  </div>
                </div>
              </div>
              <div class="like-btn">
                <i class="fa-light fa-heart"></i>
                <span>Add to Wishlist</span>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  </div>
  <!-- section end -->
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
// import 'swiper/swiper-bundle.min.css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const rooms = [
  {
    image: 'images/room/1.jpeg',
    title: 'Garden Family Room',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    guests: 2,
    beds: 1,
    baths: 1,
    price: '$129'
  },
  {
    image: 'images/room/2.jpeg',
    title: 'Premium Panorama Room',
    description: 'Quisque varius eros ac purus dignissim.',
    guests: 4,
    beds: 2,
    baths: 2,
    price: '$230'
  },
  {
    image: 'images/room/3.jpeg',
    title: 'Presidential Suite',
    description: 'Proin ornare sem sed quam tempus aliquet.',
    guests: 2,
    beds: 1,
    baths: 1,
    price: '$543'
  },
  {
    image: 'images/room/4.jpeg',
    title: 'Beach Villa Room',
    description: 'Curabitur vulputate vestibulum elementum.',
    guests: 3,
    beds: 2,
    baths: 1,
    price: '$321'
  }
];
</script>

<style scoped>
.rooms-carousel-item {
  position: relative;
  overflow: hidden;
}
.bg {
  background-size: cover;
  background-position: center;
}
</style>
