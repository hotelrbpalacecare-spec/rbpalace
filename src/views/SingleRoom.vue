<script setup>
import Litepicker from 'litepicker';
import { ref, onMounted, computed } from 'vue';
import router from "@/router";
import { userStore } from "@/stores/userStore";
import axios from "axios";
import { useRoute } from 'vue-router';
import Swiper from "swiper";
import "swiper/swiper-bundle.css";


const props = defineProps({
  slug: {
    type: String,
    required: true,
  },
  room: {
    type: Object,
    required: true,
  },
  backendUrl: {
    type: String,
    required: true,
  },
});

const route = useRoute();
const currentRouteName = computed(() => route.path)

const store = userStore();

const room = ref({});
const selectedCategory = ref("cp_price");
const paymentGateway = ref("razorpay");
const guests = ref(1);
const rooms = ref(1);
const dateRange = ref(""); 
const backendUrl = import.meta.env.VITE_API_URL;

const transactionId = ref("");
const paymentMessage = ref("");

onMounted(async () => {
  const { slug } = props;
  const roomDetails = await axios.get(backendUrl + `rooms/slug/${slug}`);
  room.value = roomDetails.data;

  // Initialize Litepicker for the date range
  const picker = new Litepicker({
    element: document.getElementById('book_date'),
    singleMode: false,
    format: 'MMMM D, YYYY',
    autoApply: false,
    minDate:new Date().setDate(new Date().getDate()),
    dropdowns: {
      maxYear: 2030,
      months: true,
      years: true,
    },
    setup: (picker) => {
      picker.on('selected', (startDate, endDate) => {
        dateRange.value = `${startDate.format('MMMM D, YYYY')} - ${endDate.format('MMMM D, YYYY')}`;
      });
      picker.on('clear', () => {
        dateRange.value = '';
      });
    },
  });
});

const guestsChangeHanlder = () => {
  if(guests.value<1) guests.value = 1;
  rooms.value = Math.max(rooms.value, Math.ceil(guests.value / 2));
};

const bookStay = async () => {
  if (!selectedCategory.value || !paymentGateway.value || !dateRange.value || !guests.value || !rooms.value) {
    alert("Please fill all the required fields.");
    return;
  }

  const [checkin, checkout] = dateRange.value.split(" - ").map((date) => {
    return new Date(date).toISOString().split("T")[0];
  });

  if (new Date(checkin) >= new Date(checkout)) {
    alert("Check-out date must be later than check-in date.");
    return;
  }

  try {
    const response = await axios.post(
      backendUrl + "transactions",
      {
        roomId: room.value.id,
        category: selectedCategory.value,
        payment_gateway: paymentGateway.value,
        check_in: checkin,
        check_out: checkout,
        guests: guests.value,
        rooms: rooms.value,
      },
      { headers: { Authorization: store.user.token } }
    );

    const {
      orderId,
      amount,
      currency,
      subTotal,
      totalTax,
      totalAmount,
      transactionId: txnId,
      rooms: noOfRooms,
      guests: noOfGuests,
    } = response.data;

    transactionId.value = txnId;
    guests.value = noOfGuests;
    rooms.value = noOfRooms;

    const razorpayOptions = {
      key_id: "rzp_test_v0wxWhlgFRsVqb",
      amount,
      currency,
      name: "Booking Payment",
      description: `Payment for booking order ${orderId}`,
      order_id: orderId,
      handler: async (paymentResponse) => {
        try {
          await axios.post(
            backendUrl + "transactions/payment-verify",
            {
              transaction_id: txnId,
              payment_id: paymentResponse.razorpay_payment_id,
              signature: paymentResponse.razorpay_signature,
              bookingDetails: {
                subTotal,
                room_id: room.value.id,
                totalTax,
                totalAmount,
                check_in: checkin,
                check_out: checkout,
                noOfRooms,
                noOfGuests,
                category: selectedCategory.value,
              },
            },
            { headers: { Authorization: store.user.token } }
          );
          paymentMessage.value = "Payment successful!";
          router.push('/dashboard');
        } catch (error) {
          paymentMessage.value = "Error confirming payment!";
        }
      },
      modal: {
        ondismiss: async () => {
          await axios.patch(
            backendUrl + `transactions/${txnId}/failed`,
            {},
            { headers: { Authorization: store.user.token } }
          );
          paymentMessage.value = "Payment cancelled by user.";
        },
      },
      theme: { color: "#3399cc" },
    };

    const razorpay = new window.Razorpay(razorpayOptions);
    razorpay.open();
  } catch (error) {
    alert('Please login before making booking.')
    await router.push("/login");
    paymentMessage.value = "Error initiating payment!";
  }
};



// Initialize Swiper on mount
onMounted(() => {
  if (document.querySelector(".single-carousel")) {
    new Swiper(".single-carousel .swiper-container", {
      preloadImages: false,
      loop: true,
      freeMode: false,
      slidesPerView: "auto",
      spaceBetween: 10,
      grabCursor: true,
      mousewheel: false,
      autoplay:true,
      speed: 1400,
      centeredSlides: true,
      effect: "slide",
      // pagination: {
      //   el: ".ss-slider-pagination",
      //   clickable: true,
      // },
      // navigation: {
      //   nextEl: ".fw-carousel-button-next",
      //   prevEl: ".fw-carousel-button-prev",
      // },
    });
  }
});
</script>

<template>
  <div class="content-section">
    <div class="section-dec"></div>
    <div class="content-dec2 fs-wrapper"></div>
    <!-- fw-carousel-wrap -->
    <div class="single-carousle-container">
      <div class="single-carousel-wrap">
        <!-- fw-carousel -->
        <div  class="single-carousel fl-wrap">
          <div class="swiper-container">
            <div  class="swiper-wrapper">
              <!-- Dynamic Swiper Slides -->
              <div
                class="swiper-slide hov_zoom"
                v-for="item in room.room_images"
                :key="item.id"
              >
                <img :src="backendUrl + item?.image_url" alt="Room Image" />
                <a
                  :href="backendUrl + item?.image_url"
                  class="box-media-zoom popup-image"
                >
                  <i class="fal fa-search"></i>
                </a>
              </div>
              <!-- Dynamic Swiper Slides End -->
            </div>
          </div>
        </div>
        <!-- fw-carousel end -->
        <!-- <div class="fw-carousel-button-prev slider-button">
          <i class="fa-solid fa-caret-left"></i>
        </div>
        <div class="fw-carousel-button-next slider-button">
          <i class="fa-solid fa-caret-right"></i>
        </div>
        <div class="sc-controls fwc_pag">
          <div class="ss-slider-pagination"></div>
        </div> -->
      </div>
      <!-- fw-carousel-wrap end -->
    </div>
    <div class="container">
      <div class="row">
        <div class="col-lg-8">
          <div class="dec-container">
            <div class="dc_dec-item_left"><span></span></div>
            <div class="text-block">
              <div class="text-block-title" v-if="!currentRouteName.includes('/event-spaces/')">
                <h4>About Accommodation</h4>
                <div class="sr-opt">
                  <div class="sa-price" v-if="!currentRouteName.includes('/event-spaces/')" style="font-size: 1.1rem;">Starting From:</div>
                  <div class="sa-price" v-else style="font-size: 1.1rem;">Price:</div>
                  <div class="sa-price">Rs.{{ room.cp_price }} / Night</div>
                </div>
              </div>
              <div class="room-card-details rcd-single" v-if="!currentRouteName.includes('/event-spaces/')">
                <ul>
                  <li><i class="fa-light fa-user"></i><span>2 Guest</span></li>
                  <li>
                    <i class="fa-light fa-bed-front"></i><span>1 Bed</span>
                  </li>
                  <li><i class="fa-light fa-bath"></i><span>1 Bath</span></li>
                </ul>
              </div>
              <div class="text-block-container">
                <p class="has-drop-cap" :style="{'white-space': 'pre',textWrap:'wrap'}">
                  {{ room.description }}
                </p>
              </div>
              <div :class="{'tbc-separator':true, 'd-none':!room?.room_amenities?.length}"></div>
              <div :class="{'tbc_subtitle':true, 'd-none':!room?.room_amenities?.length}">Room Amenities</div>
              <div :class="{'meg_aminites':true, 'd-none':!room?.room_amenities?.length}">
                <div class="row">
                  <div
                    class="col-lg-4"
                    v-for="item in room.room_amenities"
                    :key="item.id"
                  >
                    <div class="meg_aminites_item">
                      <i class="fa-thin fa-gem"></i>
                      <span>{{ item.amenity_name }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div :class="{'tbc-separator':true, 'd-none':currentRouteName.includes('/event-spaces/')}"></div>
              <div :class="{'tbc_subtitle':true, 'd-none':currentRouteName.includes('/event-spaces/')}">Room Prices</div>
              <div :class="{'meg_aminites':true, 'd-none':currentRouteName.includes('/event-spaces/')}">
                <div class="row">
                  <div
                    class="col-lg-4"
                  >
                    <div class="meg_aminites_item">
                      <!-- <i class="fa-thin fa-gem"></i> -->
                      <span>EP Price:<br/> <span style="font-size: 1.2rem;">Rs. {{ room.cp_price }}</span></span>
                    </div>
                  </div>
                  <div
                    class="col-lg-4"
                  >
                    <div class="meg_aminites_item">
                      <!-- <i class="fa-thin fa-gem"></i> -->
                      <span>CP Single Price:<br/> <span style="font-size: 1.2rem;">Rs. {{ room.cp_single_price }}</span></span>
                    </div>
                  </div>
                  <div
                    class="col-lg-4"
                  >
                    <div class="meg_aminites_item">
                      <!-- <i class="fa-thin fa-gem"></i> -->
                      <span>CP Double Price:<br/> <span style="font-size: 1.2rem;">Rs. {{ room.cp_double_price }}</span></span>
                    </div>
                  </div>
                  <div
                    class="col-lg-4"
                  >
                    <div class="meg_aminites_item">
                      <!-- <i class="fa-thin fa-gem"></i> -->
                      <span>Map Single Price:<br/> <span style="font-size: 1.2rem;">Rs. {{ room.map_single_price }}</span></span>
                    </div>
                  </div>
                  <div
                    class="col-lg-4"
                  >
                    <div class="meg_aminites_item">
                      <!-- <i class="fa-thin fa-gem"></i> -->
                      <span>Map Double Price:<br/> <span style="font-size: 1.2rem;">Rs. {{ room.map_double_price }}</span></span>
                    </div>
                  </div>
                </div>
              </div>
              <!-- <div class="tbc-separator"></div>
              <div class="row">
                <div class="col-lg-12">
                  <div class="tbc_subtitle">What included in this suite?</div>
                  <div class="text-block_list">
                    <ul>
                      <li>Upholstered seat beside the panoramic window</li>
                      <li>Bathroom with rain shower</li>
                      <li>Private balcony</li>
                      <li>Service station with coffee machine and tea</li>
                      <li>Upholstered seat beside the panoramic window</li>
                      <li>TV-UHD screen for watching</li>
                      <li>Writing desk with USB ports</li>
                    </ul>
                  </div>
                </div>
              </div> -->
              <div class="tbc-separator"></div>
            </div>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="fix-bar-init">
            <div class="fw-search-wrap">
              <div class="fw-search-wrap-title" >Book This Suite</div>
              <div class="section-separator">
                <span><i class="fa-thin fa-gem"></i></span>
              </div>
              
              <form
                class="custom-form"
                action="https://diamant.kwst.net/"
                name="bookform"
              >
                <fieldset>
                  <!-- <div class="input-wrap">
                    <label>Your Name:</label>
                    <input type="text" placeholder="Your Name *" value="" />
                  </div>
                  <div class="input-wrap">
                    <label>Phone:</label>
                    <input type="text" placeholder="Your Phone" value="" />
                  </div> -->
                  <div :class="{'input-wrap':true, 'd-none':currentRouteName.includes('/event-spaces/')}">
                    <label>Category:</label>
                    <select
                      id="category"
                      name="category"
                      v-model="selectedCategory"
                      required
                    >
                      <option value="" disabled selected>Select a category</option>
                      <option
                        value="cp_price"
                      >
                        EP Price
                      </option>
                      <option
                        value="cp_single_price"
                      >
                        CP Single Price
                      </option>
                      <option
                        value="cp_double_price"
                      >
                        CP Double Price
                      </option>
                      <option
                        value="map_single_price"
                      >
                        Map Single Price
                      </option>
                      <option
                        value="map_double_price"
                      >
                        Map Double Price
                      </option>
                    </select>
                    <!-- <input type="text" id="res_date" name="resdate" value="" /> -->
                  </div>
                  
                  <div class="date-container input-wrap">
                    <label>Date:</label>
                    <input type="text" id="book_date"  autocomplete="off" name="resdate" value="" v-model="dateRange"/>
                  </div>
                  <div class="quantity input-wrap" :class="{'d-none':currentRouteName.includes('/event-spaces/')}">
                    <div class="quantity_title">Rooms:</div>
                    <div class="quantity-item">
                      <input type="number" id="rooms" name="rooms" class="qty color-bg" v-model="rooms" v-on:change="guestsChangeHanlder" style="width: 50px;"/>
                    </div>
                  </div>
                  <div class="quantity input-wrap">
                    <div class="quantity_title">Guests:</div>
                    <div class="quantity-item">
                      <input type="number" id="guests" name="guests" class="qty color-bg" v-on:change="guestsChangeHanlder" v-model="guests" style="width: 50px;"/>
                      <!-- <input type="button" value="-" class="minus" />
                      <input
                        type="text"
                        name="quantity"
                        title="Qty"
                        class="qty color-bg"
                        data-min="1"
                        data-max="10"
                        v-model="guests"
                        data-step="0"
                        value="1"
                      />
                      <input type="button" value="+" class="plus" /> -->
                    </div>
                  </div>
                  <div class="input-wrap">
                    <label>Payment Method:</label>
                    <select
                      id="payment_gateway"
                      name="payment_gateway"
                      v-model="paymentGateway"
                      required
                    >
                      <option value="" disabled selected>Select a Payment Gateway</option>
                      <option
                        value="razorpay"
                      >
                        Razorpay
                      </option>
                    </select>
                    <!-- <input type="text" id="res_date" name="resdate" value="" /> -->
                  </div>
                  <button class="searchform-submit bs_btn" @click.prevent="bookStay">
                    Book Your Stay
                  </button>
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div class="limit-box"></div>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
