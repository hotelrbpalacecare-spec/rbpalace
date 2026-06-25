<template>
  <!--content-->
  <div class="content">
    <!-- section   -->
    <div class="content-section">
      <div class="section-dec"></div>
      <div class="content-dec2 fs-wrapper"></div>
      <div class="container">
        <!-- contacts-cards-wrap  -->
        <div class="contacts-cards-wrap">
          <div class="dec-container">
            <div class="text-block">
              <div class="row">
                <!-- contacts-card-item -->
                <div class="col-lg-4">
                  <div class="contacts-card-item">
                    <i class="fa-light fa-location-dot"></i>
                    <span>Our Location</span>
                    <p>NEAR CHOPRA MODE, BUS STAND, ON NH3 HIGHWAY,</p>
                    <a href="https://maps.app.goo.gl/3MJwWa4v7unJLFWB6" target="_blank">DHOLPUR, RAJASTHAN PINCODE: 328001</a>
                  </div>
                </div>
                <!-- contacts-card-item end-->
                <!-- contacts-card-item -->
                <div class="col-lg-4">
                  <div class="contacts-card-item">
                    <i class="fa-light fa-phone-rotary"></i>
                    <span>Our Phone</span>
                    <p>
                      We’re here to help you with your bookings, event planning,
                      or any inquiries you may have.
                    </p>
                    <a href="tel:8432432007">+91 84324 32007 ,</a>
                    <a href="tel:05642796880">05642 796880</a>
                  </div>
                </div>
                <!-- contacts-card-item end-->
                <!-- contacts-card-item -->
                <div class="col-lg-4">
                  <div class="contacts-card-item">
                    <i class="fa-light fa-mailbox"></i>
                    <span>Our Mail</span>
                    <p>
                      we strive to provide exceptional service and ensure your
                      experience with us is seamless and memorable.
                    </p>
                    <a href="mailto:hotelrbpalace@gmail.com">hotelrbpalace@gmail.com</a>
                  </div>
                </div>
                <!-- contacts-card-item end-->
              </div>
            </div>
          </div>
        </div>
        <!-- contacts-cards-wrap end   -->
        <div class="row">
          <div class="col-lg-6">
            <div class="dec-container">
              <div class="text-block">
                <div class="text-block">
                  <div class="tbc_subtitle">Get In Touch</div>
                  <div class="tbc-separator"></div>
                  <div class="contactform-wrap">
                    <form
                      class="comment-form"
                      @submit.prevent="sendMail"
                    >
                      <fieldset>
                        <div id="message"></div>
                        <div class="row">
                          <div class="col-sm-6">
                            <input
                              type="text"
                              v-model="name"
                              placeholder="Your Name *"
                            />
                          </div>
                          <div class="col-sm-6">
                            <input
                              type="email"
                              v-model="email"
                              placeholder="Email Address *"
                            />
                          </div>
                          <div class="col-sm-6">
                            <input
                              type="number"
                              v-model="contact"
                              placeholder="Contact Number *"
                            />
                          </div>
                          <div class="col-sm-6">
                            <input
                              type="subject"
                              v-model="subject"
                              placeholder="Subject *"
                            />
                          </div>
                        </div>
                        <textarea
                          v-model="message"
                          cols="40"
                          rows="3"
                          placeholder="Your Message:"
                        ></textarea>
                        <button type="submit" v-if="isSubmitting" disabled="true" class="commentssubmit">
                          Submitting...
                        </button>
                        <button type="submit" v-else class="commentssubmit">
                          Send Message
                        </button>
                      </fieldset>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="map-container mapC_vis">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3564.33505703068!2d77.88862!3d26.701741!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3973ff07d3af0e3f%3A0x178ed4c57b596f43!2sHotel%20RB%20Palace!5e0!3m2!1sen!2sin!4v1737997684157!5m2!1sen!2sin"
                width="600"
                height="450"
                style="border: 0"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
              <!-- <div class="scrollContorl"></div> -->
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
  <!--content end-->
</template>

<script setup>
import axios from "axios";
import { ref } from "vue";

const name = ref("");
const email = ref("");
const contact = ref("");
const subject = ref("");
const message = ref("");
const isSubmitting = ref(false);

async function sendMail() {
  try{
    isSubmitting.value = true;

    if (!name.value || !email.value || !contact.value || !subject.value || !message.value) {
      alert("Please fill out all fields.");
      return;
    }
    
    const response = await axios.post(import.meta.env.VITE_API_URL+ "contact",{
      subject:subject.value,
      message:`Name: ${name.value}\nContact: ${contact.value}\n\nEmail: ${email.value}\n\nMessage:\n${message.value}`
    });
    
    name.value = false;
    email.value = false;
    contact.value = false;
    subject.value = false;
    message.value = false;
    isSubmitting.value = false;
    alert("Contact form submitted successfully");
  }catch(err){
    isSubmitting.value = false;
    alert("Failed to submit Contact Form");
  }
}
</script>
