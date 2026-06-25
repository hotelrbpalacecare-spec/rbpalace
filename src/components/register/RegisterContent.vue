<script setup>
import { userStore } from "@/stores/userStore";
import axios from "axios";
import { reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useToast } from "vue-toastification";

const store = userStore();
const form = reactive({
  name: "",
  email: "",
  password: "",
  contact: "",
  emailOTP: null,
});
const hideOTP = ref(true);
const toast = useToast();

const router = useRouter();
const handleSubmit = async () => {
  try {
    await axios.post( import.meta.env.VITE_API_URL + `users/register/otp`, form);
    toast.success("OTP Sent successfully to your email");
    hideOTP.value = !hideOTP.value;
  } catch (error) {
    toast.error(
      error?.response?.data?.error ||
        "Error sending OTP , Please make sure the email is correct"
    );
    console.error(error);
  }
};

const register = async () => {
  try {
    const res = await axios.post( import.meta.env.VITE_API_URL+"users/register", form);
    
    store.login(res.data);
    /*
    <!-- 
name: "demo"
role: "user"
token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzMxNjUxNzc4LCJleHAiOjE3MzIyNTY1Nzh9.SRJRK1-mlGiZq9ync5TIJWrPAOO6u5nYswS5gtYYPQo"
        
-->
    */
  } catch (error) {
    console.error(error);
    toast.error(error?.response?.data?.message || error.message);
  } finally {
    router.push("/");
  }
};
</script>
<style></style>
<template>
  <div class="content">
    <div class="content-section">
      <div class="container">
        <div class="row">
          <div class="col-lg-12">
            <div class="dec-container">
              <div class="text-block">
                <div class="text-block">
                  <div class="tbc_subtitle">Register</div>
                  <div class="tbc-separator"></div>
                  <!-- Register form  -->
                  <div :class="`contactform-wrap ${hideOTP ? '' : 'd-none'}`">
                    <form
                      class="comment-form"
                      @submit.prevent="handleSubmit"
                      name="contactform"
                    >
                      <fieldset>
                        <div id="message"></div>
                        <div class="row">
                          <div class="col-sm-6">
                            <input
                              type="text"
                              name="name"
                              v-model="form.name"
                              id="name"
                              placeholder="Your Name *"
                              value=""
                              required
                            />
                          </div>
                          <div class="col-sm-6">
                            <input
                              type="email"
                              name="email"
                              v-model="form.email"
                              id="email"
                              placeholder="Email Address *"
                              value=""
                              required
                            />
                          </div>
                        </div>
                        <div class="row">
                          <div class="col-sm-6">
                            <input
                              type="text"
                              name="contact"
                              pattern="[0-9]{10}"
                              v-model="form.contact"
                              id="contact"
                              placeholder="Your Contact *"
                              title="Enter a valid 10 digit contact number"
                              value=""
                              required
                            />
                          </div>
                          <div class="col-sm-6">
                            <input
                              type="password"
                              name="password"
                              v-model="form.password"
                              id="password"
                              placeholder="Password *"
                              value=""
                              required
                            />
                          </div>
                        </div>
                        <div class="mt-3">
                          <button class="commentssubmit" id="submit_cnt">
                            GET OTP on email
                          </button>
                          <a
                            href="/login"
                            class="footer-widget-content-link mt-3"
                            ><span
                              >Already have an account? Login instead</span
                            ></a
                          >
                        </div>
                      </fieldset>
                    </form>
                  </div>
                  <!-- Register Form Ends -->
                  <!-- OTP Form -->
                  <div :class="`contactform-wrap ${hideOTP ? 'd-none' : ''} `">
                    <form
                      class="comment-form"
                      @submit.prevent="register"
                      name="contactform"
                    >
                      <fieldset>
                        <div id="message"></div>
                        <div class="row">
                          <div class="col-sm-12">
                            <input
                              type="text"
                              pattern="[0-9]{6}"
                              title="Please enter valid OTP"
                              name="OTP"
                              v-model="form.emailOTP"
                              id="name"
                              placeholder="Enter OTP *"
                              value=""
                              required
                            />
                          </div>
                        </div>
                        <div class="mt-3">
                          <button class="commentssubmit" id="submit_cnt">
                            Register
                          </button>
                          <a
                            href="/login"
                            class="footer-widget-content-link mt-3"
                            ><span
                              >Already have an account? Login instead</span
                            ></a
                          >
                        </div>
                      </fieldset>
                    </form>
                  </div>
                  <!-- OTP FORM ENDS -->
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="dc_dec-item_left"><span></span></div>
        <div class="dc_dec-item_right"><span></span></div>
      </div>
    </div>
    <!-- section end  -->
    <div class="content-dec"><span></span></div>
  </div>
</template>
