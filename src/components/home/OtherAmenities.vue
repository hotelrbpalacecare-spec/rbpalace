<template>
  <div
    class="content-section dark-bg hidden-section wide-section py-1"
    data-scrollax-parent="true"
  >
    <div
      class="bg"
      data-bg="images/bg/25.jpeg"
      data-scrollax="properties: { translateY: '30%' }"
    ></div>
    <div class="overlay overlay-bold"></div>
    <div class="dec-corner dc_rt"></div>
    <div class="dec-corner dc_lt"></div>
    <div class="container">
      <div class="wide_section-title ">
        <div class="row">
          <div class="col-lg-6 pb-5">
            <h5>Other aminites and services</h5>
            <h3>ENJOY COMPLETE & BEST QUALITY Cooperation</h3>
          </div>
          <div class="col-lg-6">
            <div class="clients-carousel-wrap">
              <div class="cc-btn cc-prev">
                <i class="fas fa-angle-left"></i>
              </div>
              <div class="cc-btn cc-next">
                <i class="fas fa-angle-right"></i>
              </div>
              <div class="clients-carousel">
                <div class="swiper-container">
                  <div class="swiper-wrapper">
                    <div v-for="(image, index) in clientImages" :key="index" class="swiper-slide">
                      <a href="#" class="client-item">
                        <img :src="image" alt="Client Image" loading="lazy"/>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!--boxed-container-->
      <div class="boxed-container">
        <div class="boxed-container-title">
          <div class="dec-container">
            <div class="boxed-container-title_item">
              <h4>More about us</h4>
              <h2>Luxary Premium Hotel In Dholpur, Rajasthan</h2>
              <p class="has-drop-cap">
                At RB Palace, we don’t just offer a place to stay; we offer an
                experience that blends modern luxury with heartfelt hospitality.
                Nestled on the bustling National Highway in Dholpur, RB Palace
                stands as a beacon of elegance and convenience, welcoming guests
                from across the country. Whether you are a weary traveler
                looking for comfort, a family seeking quality time, or a
                business professional requiring seamless facilities, we cater to
                all your needs with precision and warmth.
                <br />
                RB Palace prides itself on a legacy of exceptional service,
                attention to detail, and creating memories that last a lifetime.
                Every corner of our hotel is designed to exude sophistication,
                while our team of dedicated professionals ensures that every
                guest receives a warm and personalized experience.
              </p>

              <div class="tbc-separator"></div>
              <!-- <div class="signature-opt">
                <div class="signature_title">
                  <img src="/images/avatar/7.jpeg" alt="" />
                  <div class="signature_title_item">
                    <h5>Kevin Cooper</h5>
                    <h6>Hotel Manager</h6>
                  </div>
                </div>
                <div class="signature_item">
                  <img src="/images/signature.png" class="respimg" alt="" />
                </div>
              </div> -->
            </div>
          </div>
        </div>
        <div class="boxed-container-wrap">
          <div class="bg" data-bg="images/bg/6.jpeg"></div>
          <div class="overlay"></div>
          <div class="promo-video">
            <div
              class="video-box-btn image-popup color-bg"
              id="html5-videos"
              data-html="#video1"
            >
              <i class="fas fa-play"></i>
            </div>
            <h4>Video About Our Hotels</h4>
          </div>
        </div>
        <div
          style="display: none"
          id="video1"
          class="popup_video"
          data-videolink="/images/newBanquet/WhatsApp Video 2024-01-24 at 13.21.47_5d9129ed.mp4"
        >
          <video class="lg-video-object lg-html5" controls preload="none">
            <source src="/images/newBanquet/WhatsApp Video 2024-01-24 at 13.21.47_5d9129ed.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
      <!--boxed-container end-->
      
    </div>
  </div>
  <div class="content-section pt-5">
    <div class="container" >
      <div class="section-title">
        <h4></h4>
        <h2 style="color: #323246;">Our Clients</h2>
        <div class="section-separator">
          <span><i class="fa-thin fa-gem"></i></span>
        </div>
      </div>
      <div class="sc-dec3" style="left: 40%; bottom: -200px"></div>
      <!--aminites-cards-wrap-->
      <div class="aminites-cards-wrap">
        <div class="row">
          <!-- Display only the first two rows initially -->
          <div
            v-for="(icon, index) in visibleIcons"
            :key="index"
            class="col-lg-3 col-md-4 col-sm-6 col-12"
          >
            <div class="aminites-card-item">
              <img :src="icon" alt="Client Icon" loading="lazy" class="icon-image" />
            </div>
          </div>
        </div>

        <!-- Collapsible section -->
        <div v-if="hiddenIcons.length && isExpanded" class="row">
          <div
            v-for="(icon, index) in hiddenIcons"
            :key="index"
            class="col-lg-3 col-md-4 col-sm-6 col-12"
          >
            <div class="aminites-card-item">
              <img :src="icon" alt="Client Icon" loading="lazy" class="icon-image" />
            </div>
          </div>
        </div>

        <!-- Toggle button -->
        <div class="toggle-button">
          <button @click="toggleExpand" class="btn btn-primary">
            {{ isExpanded ? 'Show Less' : 'Show More' }}
          </button>
        </div>
      </div>
      <!--aminites-cards-wrap end-->
      <div class="sc-dec" style="left: -220px; bottom: -100px"></div>
      <div class="sc-dec2" style="right: 220px; top: 50%"></div>
    </div>
    <div class="tbc-separator"></div>
  </div>
</template>

<style scoped>
.aminites-cards-wrap {
  position: relative;
  padding: 20px;
}
.aminites-card-item {
  text-align: center;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 5px;
  height: 200px;
  width: 280px;
  margin-bottom: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.icon-image {
  max-height: 100%;
  max-width: 100%;
  display: block;
  margin: 0 auto;
}
.toggle-button {
  text-align: center;
  margin-top: 20px;
}
</style>

<script setup>
  import { ref,computed, onMounted } from 'vue';

  const icons = ref([]);

  const isExpanded = ref(false);

  const visibleIcons = computed(() => icons.value.slice(0, 8));
  const hiddenIcons = computed(() => icons.value.slice(8));

  const toggleExpand = () => {
    isExpanded.value = !isExpanded.value;
  };

  
  const clientImages = ref([]);
  
  onMounted(() => {
    const files = import.meta.glob('/images/logos/clients/*.{png,jpg,svg}');
    icons.value = Object.keys(files).map((path) => path.replace('/src', ''));
    const images = import.meta.glob('/images/logos/partners/*.{png,jpg,jpeg,svg}');
    
    clientImages.value = Object.keys(images).map((path) => path.replace('/src', ''));
  });

</script>

<style lang="scss" scoped></style>
