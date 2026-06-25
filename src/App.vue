<script setup>
import Footer from "./components/Footer.vue";
import Loader from "./components/Loader.vue";
import Navbar from "./components/Navbar1.vue";
import { RouterView } from "vue-router";
import { usePlugins } from "./assets/js/usePlugins";


usePlugins();
</script>

<template>
  <body>
    <Loader />
    <div id="main">
      <Navbar />
      <RouterView />
      <Footer/>
    </div>
  </body>
</template>
