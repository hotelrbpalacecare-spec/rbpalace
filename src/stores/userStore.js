import { ref, computed, watch } from "vue";
import { defineStore } from "pinia";
import { useLocalStorage } from "@vueuse/core";

export const userStore = defineStore("user", () => {
  // Initialize user state using localStorage for persistence
  const user = useLocalStorage("user", {
    name: "DEMO", // Default name
    token: "",
    role: "",
    isLoggedIn: false,
  });

  // Login function to update the user state
  const login = (userData) => {
    user.value.name = userData.name;
    user.value.token = userData.token;
    user.value.role = userData.role;
    user.value.isLoggedIn = true;
  };

  // Logout function to reset the user state
  const logout = () => {
    user.value.name = "DEMO";
    user.value.token = "";
    user.value.role = "";
    user.value.isLoggedIn = false;
  };

  // Watch for changes in the login status (optional debugging)
  watch(
    () => user.value.isLoggedIn,
    (newValue) => {
      console.log("Login status changed:", newValue);
    }
  );

  // Computed property to check if the user is an admin
  const isAdmin = computed(() => user.value.role === "admin");

  // Return the state and functions
  return { user, login, logout, isAdmin };
});
