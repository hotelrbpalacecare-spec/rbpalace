<script setup>
import { userStore } from "@/stores/userStore";

const store = userStore();
</script>
<template>
  <header class="main-header">
    <div class="container">
      <!--  header-top -->
      <div class="header-top fl-wrap d-none d-lg-block">
        <div class="header-top_contacts">
          <a href="tel:8432432007"><span>Call:</span> +91 84324 32007 ,</a>
          <a href="tel:05642796880"><span>, </span> 05642 796880</a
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
            <div class="star-rating" >
              <i class='fa-solid fa-star'></i>
              <i class='fa-solid fa-star'></i>
              <i class='fa-solid fa-star'></i>
              <i class='fa-solid fa-star'></i>
              <i class='fa-solid fa-star'></i>
            </div>
            <p>Our ratings on Booking.com</p>
          </a>
        </div>
      </div>
      <!--  header-top end  -->
      <div class="nav-holder-wrap init-fix-header fl-wrap">
        <a href="/" class="logo-holder"
          ><img src="/images/logo2.png" alt=""
        /></a>
        <!--  navigation -->
        <div class="nav-holder main-menu">
          <nav>
            <ul>
              <li>
                <a href="/" class="act-link"> Home </a>
              </li>
              <li><a href="/about">About</a></li>
              <li>
                <a href="/rooms">Rooms</a>
              </li>

              <li><a href="/contact">Contact</a></li>
              <li><a href="/careers">Careers</a></li>

              <li
                class="float-right"
                v-if="store.user.isLoggedIn && store.user.role == 'admin'"
              >
                <a href="/dashboard">Admin dashboard</a>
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

        <!-- nav-button-wrap-->
        <div class="nav-button-wrap">
          <div class="nav-button"><span></span><span></span><span></span></div>
        </div>
        <!-- nav-button-wrap end-->
        <div class="main-menu vismobmenu">
          <nav class="menusb sliding-menu" style="height: 216px">
            <div class="sliding-menu-wrapper" style="width: 900px">
              <ul
                id="menu-panel-qb058"
                class="menu-panel-root"
                style="width: 300px"
              >
                <li>
                  <a href="#menu-panel-0vtp0" class="act-link nav">Home</a>
                </li>
                <li><a href="/about">About</a></li>
                <li>
                  <a href="#menu-panel-wxosx" class="nav">Rooms</a>
                </li>
                <li><a href="/contact">Contact</a></li>
                <li><a href="/careers">Careers</a></li>
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </div>
  </header>
  <div class="header-overlay close_cart-init"></div>
</template>
