<script setup>

import AboutUs from "@/components/home/AboutUs.vue";
import Amenities from "@/components/home/Amenities.vue";
import BreadCrumbs from "@/components/home/BreadCrumbs.vue";
import Hero from "@/components/home/Hero.vue";
import MoreAboutUs from "@/components/home/MoreAboutUs.vue";
import OtherAmenities from "@/components/home/OtherAmenities.vue";
import RoomCarousal from "@/components/home/RoomCarousal.vue";
import Testimonials from "@/components/home/Testimonials.vue";



</script>

<template>
  <Hero />  
  <div class="content">
    <!-- <BreadCrumbs /> -->
    <AboutUs />
    <!-- <RoomCarousal /> -->
    <Amenities />
    <OtherAmenities />
    <!-- <MoreAboutUs /> -->
    <Testimonials />
    <div class="content-dec"><span></span></div>
  </div>
</template>
