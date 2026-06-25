<script setup>
import { userStore } from "@/stores/userStore";
import { useRouter } from "vue-router";
import axios from "axios";
import { ref } from "vue";

const store = userStore();
const router = useRouter();
const loading = ref(false);

const logout = async () => {
  if (loading.value) return;
  loading.value = true;

  try {
  
    store.logout();
    localStorage.removeItem("user-session");
    sessionStorage.clear();

    // Redirect to home page
    await router.push("/");

  } catch (error) {
    console.error("Logout error:", error);
    // If navigation fails, force reload as fallback
    window.location.href = "/";
  } finally {
    loading.value = false;
  }
};

// Handle logout when user is idle (optional)
let idleTimer;
const IDLE_TIMEOUT = 30 * 60 * 1000; // 30 minutes

const resetIdleTimer = () => {
  if (!store.user.isLoggedIn) return;
  clearTimeout(idleTimer);
  idleTimer = setTimeout(logout, IDLE_TIMEOUT);
};

// Setup idle timer
if (store.user.isLoggedIn) {
  window.addEventListener("mousemove", resetIdleTimer);
  window.addEventListener("keypress", resetIdleTimer);
  resetIdleTimer();
}

// Cleanup
onBeforeUnmount(() => {
  clearTimeout(idleTimer);
  window.removeEventListener("mousemove", resetIdleTimer);
  window.removeEventListener("keypress", resetIdleTimer);
});
</script>

<template>
  <button
    @click="logout"
    :disabled="loading"
    class="btn-logout"
    aria-label="Logout"
  >
    <span v-if="loading">
      Logging out...
    </span>
    <span v-else>
      <slot>Logout</slot>
    </span>
  </button>
</template>