<script setup>
import { userStore } from "@/stores/userStore";
import { useRouter } from "vue-router";
import axios from "axios";
import { reactive, ref } from "vue";
import { useToast } from "vue-toastification";

const store = userStore();
const toast = useToast();
const router = useRouter();
const error = ref("");
const loading = ref(false);

const form = reactive({
  email: "",
  password: ""
});

// Validation helper
const validateForm = () => {
  if (!form.email || !form.password) {
    error.value = "Please fill in all required fields";
    return false;
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(form.email)) {
    error.value = "Please enter a valid email address";
    return false;
  }

  if (form.password.length < 6) {
    error.value = "Password must be at least 6 characters long";
    return false;
  }

  return true;
};

const handleSubmit = async (e) => {
  e.preventDefault();
  
  // Reset error state
  error.value = "";
  
  // Validate form before submission
  if (!validateForm()) return;

  loading.value = true;

  try {
    const response = await axios.post( import.meta.env.VITE_API_URL+"users/login", form);

    // Validate response data
    const { data } = response;
    if (!data?.token || !data?.name || !data?.role) {
      throw new Error("Invalid response from server");
    }

    // Update auth header first
    axios.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;

    // Update store with user data
    store.login({
      name: data.name,
      token: data.token,
      role: data.role
    });

    // Clear form data for security
    form.email = "";
    form.password = "";

    // Redirect to home page
    await router.push("/");

  } catch (err) {
    handleError(err);
  } finally {
    loading.value = false;
  }
};

// Centralized error handling
const handleError = (err) => {
  console.error("Login error:", err);
  
  if (err.code === "ECONNABORTED") {
    error.value = "Request timed out. Please try again.";
    toast.error("Request timed out. Please try again.");
    return;
  }

  if (!navigator.onLine) {
    error.value = "No internet connection. Please check your network.";
    toast.error("No internet connection. Please check your network.");
    return;
  }

  if (err.response) {
    switch (err.response.status) {
      case 400:
        error.value = "Invalid email or password";
        toast.error("Invalid email or password");
        break;
      case 401:
        error.value = "Invalid credentials";
        toast.error("Invalid credentials");
        break;
      case 429:
        error.value = "Too many attempts. Please try again later.";
        toast.error("Too many attempts. Please try again later.");
        break;
      case 500:
        error.value = "Server error. Please try again later.";
        toast.error("Server error. Please try again later.");
        break;
      default:
        error.value = err.response.data?.message || "An unexpected error occurred";
        toast.error(err.response.data?.error || "An unexpected error occurred");
    }
  } else {
    error.value = "Unable to connect to the server. Please try again.";
    toast.error("Unable to connect to the server. Please try again.");
  }
};
</script>

<template>
  <div class="content pb-5">
    <div class="container">
      <div class="row">
        <div class="col-lg-12">
          <div class="dec-container">
            <div class="text-block">
              <div class="text-block">
                <div class="tbc_subtitle">Login</div>
                <div class="tbc-separator"></div>
                <div class="contactform-wrap">
                 

                  <form
                    class="comment-form"
                    @submit="handleSubmit"
                    name="contactform"
                    id="contactform"
                    autocomplete="off"
                  >
                    <fieldset :disabled="loading">
                      <div id="message"></div>
                      <div class="row">
                        <div class="col-sm-12">
                          <input
                            type="email"
                            v-model.trim="form.email"
                            name="email"
                            id="email"
                            placeholder="Email Address *"
                            required
                            autocomplete="email"
                            :maxlength="100"
                          />
                        </div>
                      </div>
                      <div class="row">
                        <div class="col-sm-12">
                          <input
                            type="password"
                            name="password"
                            v-model.trim="form.password"
                            id="password"
                            placeholder="Password *"
                            required
                            autocomplete="current-password"
                            :maxlength="100"
                          />
                        </div>
                      </div>
                      <div class="mt-3">
                        <button 
                          type="submit"
                          class="commentssubmit" 
                          id="submit_cnt"
                          :disabled="loading"
                        >
                          {{ loading ? 'Logging in...' : 'Login' }}
                        </button>
                        <router-link
                          to="/register"
                          class="footer-widget-content-link mt-3"
                        >
                          <span>Don't have an account? Register instead</span>
                        </router-link>
                      </div>
                    </fieldset>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="dc_dec-item_left"><span></span></div>
      <div class="dc_dec-item_right"><span></span></div>
    </div>
    <div class="content-dec"><span></span></div>
  </div>
</template>