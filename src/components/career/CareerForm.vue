<template>
  <!--content-->
  <div class="content">
    <!-- section   -->
    <div class="content-section">
      <div class="section-dec"></div>
      <div class="content-dec2 fs-wrapper"></div>
      <div class="container">
        <!-- contacts-cards-wrap  -->
        <!-- <div class="contacts-cards-wrap">
          <div class="dec-container">
            <div class="text-block">
              <div class="row">
                
                <div class="col-lg-4">
                  <div class="contacts-card-item">
                    <i class="fa-light fa-location-dot"></i>
                    <span>Our Location</span>
                    <p>NEAR CHOPRA MODE, BUS STAND, ON NH3 HIGHWAY,</p>
                    <a href="#">DHOLPUR, RAJASTHAN PINCODE: 328001</a>
                  </div>
                </div>
                
                
                <div class="col-lg-4">
                  <div class="contacts-card-item">
                    <i class="fa-light fa-phone-rotary"></i>
                    <span>Our Phone</span>
                    <p>
                      We’re here to help you with your bookings, event planning,
                      or any inquiries you may have.
                    </p>
                    <a href="tel:8432432007">+91 84324 32007</a>
                    <a href="tel:05642796880">05642 796880</a
                  </div>
                </div>
                <div class="col-lg-4">
                  <div class="contacts-card-item">
                    <i class="fa-light fa-mailbox"></i>
                    <span>Our Mail</span>
                    <p>
                      we strive to provide exceptional service and ensure your
                      experience with us is seamless and memorable.
                    </p>
                    <a href="#">hotelrbpalace@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div> -->
        <!-- contacts-cards-wrap end   -->
        <div class="row">
          <div class="col-lg-6 mx-auto">
            <div class="dec-container">
              <div class="text-block">
                <div class="text-block">
                  <div class="tbc_subtitle">Get In Touch</div>
                  <div class="tbc-separator"></div>
                  <div class="contactform-wrap">
                    <form
                      class="comment-form"
                      @submit.prevent="submitForm"
                    >
                      <fieldset>
                        <div id="message"></div>
                        <div class="row">
                          <div class="col-sm-6">
                            <input
                              type="text"
                              name="name"
                              v-model="careerDetails.name"
                              placeholder="Your Name *"
                            />
                          </div>
                          <div class="col-sm-6">
                            <input
                              type="email"
                              name="email"
                              v-model="careerDetails.email"
                              placeholder="Email Address *"
                            />
                          </div>
                        </div>
                        <div class="row">
                          <div class="col-sm-6">
                            <input
                              type="number"
                              name="contact"
                              v-model="careerDetails.contact"
                              placeholder="Contact *"
                            />
                          </div>
                          <div class="col-sm-6">
                            <input
                              type="text"
                              name="position"
                              v-model="careerDetails.position"
                              placeholder="Position *"
                            />
                          </div>
                        </div>
                        <div class="mb-3">
                          <input
                            type="file"
                            name="resume"
                            id="resume"
                            class="form-control"
                            @change="addImage"
                          />
                          <!-- <ul class="list-group mt-2">
                            <li
                              class="list-group-item d-flex justify-content-between align-items-center"
                              v-for="(image, index) in newImages"
                              :key="index"
                            >
                              {{ image.name }}
                              <button
                                type="button"
                                class="btn btn-sm btn-danger"
                                @click="removeImage(index)"
                              >
                                Remove
                              </button>
                            </li>
                          </ul> -->
                        </div>
                        <button type="submit" class="commentssubmit">
                          Send Message
                        </button>
                      </fieldset>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- <div class="col-lg-6">
            <div class="map-container mapC_vis">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3564.3941376818248!2d77.8915667!3d26.699852800000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjbCsDQxJzU5LjUiTiA3N8KwNTMnMjkuNiJF!5e0!3m2!1sen!2sin!4v1731444337504!5m2!1sen!2sin"
                width="600"
                height="450"
                style="border: 0"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
              <div class="scrollContorl"></div>
            </div>
          </div> -->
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
import { userStore } from "@/stores/userStore";

const store = userStore();

const careerDetails = ref({
  name: "",
  email: "",
  contact: "",
  position:null,
  resume_file:"" 
});

const allowedFileTypes = ["application/pdf"];
const maxFileSize = 15 * 1024 * 1024; // 15MB

const addImage = (event) => {
  const file = event.target.files[0];

  
  if (!allowedFileTypes.includes(file.type)) {
    alert(`Invalid file type: ${file.name}. Only PDF are allowed.`);
    return false;
  }

  if (file.size > maxFileSize) {
    alert(`File size too large: ${file.name}. Max size is 15MB.`);
    return false;
  }

  careerDetails.value.resume_file = file;
};

const submitForm = async () => {
  try {
    const formData = new FormData();

    formData.append("name", careerDetails.value.name);
    formData.append("email", careerDetails.value.email);
    formData.append("contact", careerDetails.value.contact);
    formData.append("position", careerDetails.value.position);
    formData.append(`resume_file`, careerDetails.value.resume_file);

    const response = await axios.post( import.meta.env.VITE_API_URL+"careers", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: store.user.token,
      },
    });

    alert("Career Form submitted successfully!");
    // Reset the form after submission
    careerDetails.value = {
      name: "",
      email: "",
      contact: "",
      position: "",
      resume_file: "",
    };
  } catch (error) {
    console.error("Error adding Career request:", error);
    alert("Failed to add Career Request. Please try again.");
  }
};

</script>
