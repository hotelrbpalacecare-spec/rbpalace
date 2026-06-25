<script setup>
import Sidebar from './Sidebar.vue';
</script>

<style lang="scss" scoped></style>
<template>
    <!--  section  -->
    <div
      class="content-section parallax-section hero-section hidden-section"
      data-scrollax-parent="true"
    >
      <div
        class="bg par-elem"
        data-bg="/images/newBanquet/IMG_20230725_145711.jpeg"
        data-scrollax="properties: { translateY: '30%' }"
      ></div>
      <div class="overlay"></div>
      <div class="container">
        <div class="section-title">
          <h4>Enjoy your time in our Hotel with pleasure.</h4>
          <h2>My Bookings</h2>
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
     <Sidebar/>
  </template>
  
  