<script setup>

import axios from "axios";
import { onMounted, ref } from "vue";

const backendUrl = import.meta.env.VITE_API_URL;

const rooms = ref([]);
onMounted(async () => {
  let r = await axios.get( import.meta.env.VITE_API_URL+"rooms");
  
  rooms.value = r.data.rooms;
});
</script>

<template>
  <!--  section  -->
  <div
    class="content-section parallax-section hero-section hidden-section dark-bg"
    data-scrollax-parent="true"
  >
    <div
      class="bg par-elem"
      data-bg="/images/bg/1.jpeg"
      data-scrollax="properties: { translateY: '30%' }"
    ></div>
    <div class="overlay"></div>
    <div class="container">
      <div class="section-title">
        <h4>Enjoy your time in our Hotel with pleasure.</h4>
        <h2>Rooms And Suites</h2>
        <div class="section-separator">
          <span><i class="fa-thin fa-gem"></i></span>
        </div>
      </div>
    </div>
    <div class="hero-section-scroll">
      <div class="mousey">
        <div class="scroller"></div>
      </div>
    </div>
    <div class="dec-corner dc_lb"></div>
    <div class="dec-corner dc_rb"></div>
    <div class="dec-corner dc_rt"></div>
    <div class="dec-corner dc_lt"></div>
  </div>
  <!-- section end  -->
  <!--content-->
  <div class="content">
    <!-- section   -->
    <div class="content-section">
      <div class="content-dec2 fs-wrapper"></div>
      <div class="section-dec"></div>

      <div class="container">
        <div class="dec-container">
          <div class="dc_dec-item_left"><span></span></div>
          <div class="dc_dec-item_right"><span></span></div>
          <div class="text-block">
            <!-- gallery start              
category_id:1
createdAt:"2024-11-19T14:07:33.000Z"
description:"A beautiful ocean view room"
id:2
name:"Ocean View Room"
price:1500
room_amenities:(2) [{…}, {…}]
room_images:
[0: {id: 1
image_url: "uploads/room_images/2024/11/19-11-2024-65e891651bf9dcc63b047acf5b68c33332f4be80.jpeg"
room_id: 2}]
slug:"ocean-view-room"
status:"available"
updatedAt:"2024-11-19T14:07:33.000Z"
            -->
            <div
              class="gallery-items grid-big-pad lightgallery"
              v-for="room in rooms"
            >
              <!-- gallery-item-->
              <div class="gallery-item desserts">
                <div class="grid-item-holder hov_zoom">
                  <img
                    :src="
                       backendUrl + room.room_images[0]?.image_url
                    "
                    alt=""
                  />
                </div>
                <div class="grid-item-details">
                  <h3>
                    <a :href="'/rooms/' + room.slug">{{ room.name }}</a>
                  </h3>
                  <p>
                    {{ room.description }}
                  </p>

                  <div class="grid-item_price">
                    <div>
                      Starting at: 
                    </div><br/>
                    
                    <span> Rs.{{ room.cp_price }}/Night</span>
                  </div>
                  <a :href="'/rooms/' + room.slug" class="gid_link"
                    ><span>View Details</span>
                    <i class="fa-light fa-arrow-right-long"></i
                  ></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- section end  -->
    <div class="content-dec"><span></span></div>
  </div>
  <!--content end-->
</template>

<style scoped></style>
