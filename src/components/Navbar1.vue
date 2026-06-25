<script setup>
import { userStore } from "@/stores/userStore";
import axios from "axios";
import {computed , onMounted, ref } from "vue";
import { useRoute } from 'vue-router';

const store = userStore();
const backendUrl = import.meta.env.VITE_API_URL;

const eventSpaces = ref([]);

const route = useRoute();

const currentPath = computed(() => route.path);


onMounted(async () => {
  try {
    const response = await axios.get( backendUrl + `rooms?type=eventSpace`);

    eventSpaces.value = response.data.rooms;
  } catch (error) {
    console.error("Error fetching Event Spaces:", error);
  }
});

</script>
<template>
  <header class="main-header dark-bg">
    <div class="container">
      <!--  header-top -->
      <div class="header-top fl-wrap d-none d-lg-block">
        <div class="header-top_contacts">
          <a href="tel:8432432007"><span>Call:</span> +91 84324 32007 ,</a>
          <a href="tel:05642796880"> 05642 796880</a
          ><a href="https://maps.app.goo.gl/3MJwWa4v7unJLFWB6" target="_blank" style="backdrop-filter: blur(2px);"><span>Find us:</span> NEAR CHOPRA MODE, BUS STAND, ON NH3 HIGHWAY, DHOLPUR, RAJASTHAN, 328001</a>
        </div>
        <!-- <div class="header-social">
          <ul>
            <li>
              <a href="#" target="_blank"
                ><i class="fa-brands fa-facebook-f"></i
              ></a>
            </li>
            <li>
              <a href="#" target="_blank"
                ><i class="fa-brands fa-x-twitter"></i
              ></a>
            </li>
            <li>
              <a href="#" target="_blank"
                ><i class="fa-brands fa-instagram"></i
              ></a>
            </li>
            <li>
              <a href="#" target="_blank"
                ><i class="fa-brands fa-tiktok"></i
              ></a>
            </li>
          </ul>
        </div> -->
        <div class="booking-reviews">
          <div class="br-counter">
            <div class="ribbon"></div>
            <span>4.9</span>
          </div>
          <a href="#" target="_blank" class="br_link">
            <div class="star-rating" ><i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i></div>
            <p>Our ratings on Booking.com</p>
          </a>
        </div>
      </div>

      <div class="nav-holder-wrap init-fix-header fl-wrap">
        <a href="/" class="logo-holder"
          ><img src="/images/logo2.png" alt=""
        /></a>

        <div class="nav-holder main-menu">
        <nav>
            <ul>
              <li>
                <a href="/" :class="{'act-link':currentPath==='/'?true:false}"> Home </a>
              </li>
              <li>
                <a href="/about" :class="{'act-link':currentPath.includes('/about')?true:false}">About</a>
              </li>
              <li>
                <a href="/rooms" :class="{'act-link':currentPath.includes('/rooms')?true:false}">Rooms</a>
                <!--second level -->

                <!--second level end-->
              </li>
             <li>
              <a href="#">Event Spaces</a>
              <ul>
                <li v-for="eventSpace in eventSpaces" :key="eventSpace.id">
                  <a :href="`/event-spaces/${eventSpace.slug}`">{{ eventSpace.name }}</a>
                </li>
              </ul>
             </li>
              <li>
                <a href="/contact" :class="{'act-link':currentPath.includes('/contact')?true:false}">Contact</a>
              </li>
              <li>
                <a href="/careers" :class="{'act-link':currentPath.includes('/careers')?true:false}">Careers</a>
              </li>
              <li
                class="float-right"
                v-if="store.user.isLoggedIn && store.user.role == 'admin'"
              >
                <a href="/admin/bookings">Admin dashboard</a>
                <a href="/logout">Logout</a>
              </li>

              <li
                class="float-right"
                v-else-if="store.user.isLoggedIn && store.user.role == 'user'"
              >
                <a href="/dashboard">My Bookings</a>
                <a href="/logout">Logout</a>
              </li>
              <li v-else>
                <a href="/login">Login</a>
              </li>
            </ul>
          </nav>
        </div>
        <!-- navigation  end -->

        <div class="nav-button-wrap vismobmenu">
          <div class="nav-button"><span></span><span></span><span></span></div>
        </div>
        <!-- nav-button-wrap end-->
      </div>
    </div>
  </header>
  <div class="header-overlay close_cart-init"></div>
</template>
