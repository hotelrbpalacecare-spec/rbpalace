<script setup>
import { onMounted, ref } from "vue";
import axios from "axios";
import { userStore } from "@/stores/userStore";
import { useRouter } from "vue-router";


const router = useRouter();

const props = defineProps({
  slug: {
    type: String,
    required: true,
  },
});

const roomForm = ref({
  id:'',
  name: "",
  description: "",
  slug: "",
  cp_price:null,
  cp_single_price:null,
  cp_double_price:null,
  map_single_price:null,
  map_double_price:null,
  status: "available",
  type:"room",
  category_id: null, // Holds the selected category ID
  amenities: [],
  images: [], // Files for upload
});

const backendUrl = import.meta.env.VITE_API_URL;

onMounted(async () => {
  const { slug } = props;
  const roomDetails = await axios.get(backendUrl + `rooms/slug/${slug}`);

  const roomData = roomDetails?.data;
  
  roomForm.value = {
    id: roomData.id,
    name: roomData.name,
    description: roomData.description,
    slug: roomData.slug,
    cp_price:roomData.cp_price,
    cp_single_price:roomData.cp_single_price,
    cp_double_price:roomData.cp_double_price,
    map_single_price:roomData.map_single_price,
    map_double_price:roomData.map_double_price,
    status: roomData.status,
    type:"room",
    category_id: roomData?.category_id, 
    amenities: roomData?.room_amenities,
    images: roomData?.room_images,
  };

  
})


const categories = ref([]); // Categories fetched from the API
const newAmenity = ref("");
const newImages = ref([]); // Temporary image storage before upload
const store = userStore();
// Fetch categories for the dropdown
const fetchCategories = async () => {
  try {
    const response = await axios.get( import.meta.env.VITE_API_URL+"room-categories");
    categories.value = response.data; // Populate categories list
  } catch (error) {
    console.error("Error fetching categories:", error);
  }
};

// Add an amenity
const addAmenity =async () => {
  const response = await axios.post( import.meta.env.VITE_API_URL+"room-amenities", {room_id:roomForm.value.id, amenity_name:newAmenity.value}, {
    headers: {
      Authorization: store.user.token,
    },
  });

  alert("Amenity added successfully!");

  if (response.data.id) {
    roomForm.value.amenities.push(response.data);
    newAmenity.value = ""; // Clear input
  }
};

// Remove an amenity
const removeAmenity = async(index) => {

  const roomAmenityDetails = roomForm.value.amenities[index];

  const response = await axios.delete( import.meta.env.VITE_API_URL+"room-amenities/"+roomAmenityDetails.id, {
    headers: {
      Authorization: store.user.token,
    },
  });

  alert("Amenity deleted successfully!");

  roomForm.value.amenities.splice(index, 1);

};

const addImage =async (index) => {

  const formData = new FormData();

  formData.append("room_id",roomForm.value.id);
  formData.append("room_image",roomForm.value.images[index]);

  const response = await axios.post( import.meta.env.VITE_API_URL+"room-images",formData, {
    headers: {
      "Content-Type":"multipart/form-data",
      Authorization: store.user.token,
    },
  });

  alert("Image added successfully!");

  if (response.data.id) {
    roomForm.value.images.splice(index, 1);
    newImages.value.splice(index, 1);
    roomForm.value.images.push(response.data);
  }
};

const deleteImage = async(index) => {

  const roomImages = roomForm.value.images[index];

  const response = await axios.delete( import.meta.env.VITE_API_URL+"room-images/"+roomImages.id, {
    headers: {
      Authorization: store.user.token,
    },
  });

  alert("Image deleted successfully!");

  roomForm.value.images.splice(index, 1);

};

const allowedFileTypes = ["image/jpeg", "image/png", "image/jpg"];
const maxFileSize = 15 * 1024 * 1024; // 15MB

const addImages = (event) => {
  const files = Array.from(event.target.files);

  files.forEach((file) => {
    if (!allowedFileTypes.includes(file.type)) {
      alert(`Invalid file type: ${file.name}. Only JPG and PNG are allowed.`);
      return;
    }

    if (file.size > maxFileSize) {
      alert(`File size too large: ${file.name}. Max size is 15MB.`);
      return;
    }

    roomForm.value.images.push(file);
    newImages.value.push(file);
  });
};

// Remove an image
const removeImage = (index) => {
  roomForm.value.images.splice(index, 1);
  newImages.value.splice(index, 1); // Remove from temp display
};

// Submit the form
const submitForm = async () => {
  try {
    const { slug } = props;

    roomForm.value.amenities = roomForm.value.amenities.map(aminity=>aminity.amenity_name);

    const response = await axios.put( import.meta.env.VITE_API_URL+"rooms/"+roomForm.value.id, roomForm.value, {
      headers: {
        Authorization: store.user.token,
      },
    });


    if(slug != response.data.room.slug){
      await router.push("/admin/rooms/update/"+response.data.room.slug);
    }

    alert("Room updated successfully!");
    // Reset the form after submission
  } catch (error) {
    console.error("Error updating room:", error);
    alert("Failed to update room. Please try again.");
  }
};

// Fetch categories on component mount
onMounted(() => {
  fetchCategories();
});
</script>

<template>
  <div class="card">
    <div class="card-body">
      <h3 class="tbc_subtitle">Update Room</h3>
      <form @submit.prevent="submitForm" class="comment-form">
        <div class="mb-3">
          <input
            type="text"
            id="name"  
            class="form-control"
            v-model="roomForm.name"
            placeholder="Enter room name"
            required
          />
        </div>
        <div class="mb-3">
          <textarea
            id="description" 
            class="form-control" 
            v-model="roomForm.description"
            placeholder="Enter room description"
            required 
          ></textarea>     
        </div> 

        <!-- <div class="mb-3">
          <input
            type="text"
            id="slug"
            class="form-control"
            v-model="roomForm.slug"
            placeholder="Enter room slug"
            required
          />
        </div> -->

        <div class="mb-3">
          <input
            type="number"
            id="cp_price"
            class="form-control"
            v-model="roomForm.cp_price"
            placeholder="Enter room EP Price"
            required
          />
        </div>
        <div class="mb-3">
          <input
            type="number"
            id="cp_single_price"
            class="form-control"
            v-model="roomForm.cp_single_price"
            placeholder="Enter room CP Single price"
            required
          />
        </div>
        <div class="mb-3">
          <input
            type="number"
            id="cp_double_price"
            class="form-control"
            v-model="roomForm.cp_double_price"
            placeholder="Enter room CP Double price"
            required
          />
        </div>
        <div class="mb-3">
          <input
            type="number"
            id="map_single_price"
            class="form-control"
            v-model="roomForm.map_single_price"
            placeholder="Enter room Map Single price"
            required
          />
        </div>
        <div class="mb-3">
          <input
            type="number"
            id="map_double_price"
            class="form-control"
            v-model="roomForm.map_double_price"
            placeholder="Enter room Map Double price"
            required
          />
        </div>

        <div class="mb-3">
          <label for="">Categories</label>
          <select
            id="category_id"
            class="form-control"
            v-model="roomForm.category_id"
            required
          >
            <option value="" disabled selected>Select a category</option>
            <option
              v-for="category in categories"
              :key="category.id"
              :value="category.id"
            >
              {{ category.name }}
            </option>
          </select>
        </div>

        <div class="mb-3">
          <label for="">Status</label>
          <select id="status" class="form-control" v-model="roomForm.status">
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </div>

        <div class="mb-3">
          <div class="input-group mb-2">
            <div class="container-fluid">
              <div class="row">
                <div class="col-lg-9">
                  <input
                    type="text"
                    id="amenities"
                    class="form-control"
                    v-model="newAmenity"
                    placeholder="Enter amenity name"
                  />
                </div>
                <div class="col-lg-3">
                  <button
                    type="button"
                    class="btn btn-primary"
                    @click="addAmenity"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
          <ul class="list-group">
            <li
              class="list-group-item d-flex justify-content-between align-items-center"
              v-for="(amenity, index) in roomForm.amenities"
              :key="index"
            >
              {{ amenity.amenity_name || amenity }}
              <button
                type="button"
                class="btn btn-sm btn-danger"
                @click="removeAmenity(index)"
              >
                Remove
              </button>
            </li>
          </ul>
        </div>

        <div class="mb-3">
          <input
            type="file"
            id="images"
            class="form-control"
            @change="addImages"
            multiple
          />
          <ul class="list-group mt-2">
            <li
              class="list-group-item d-flex justify-content-between align-items-center py-2"
              v-for="(image, index) in roomForm.images"
              :key="index"
            >
              <img v-if="image.image_url" :src="backendUrl + image?.image_url" alt="Room Image" style="height: 100px; width: 100px;"/>
              <p v-else>{{ image.name }}</p>
              <div class="d-flex ">
                <button
                  type="button"
                  v-if="image.name"
                  class="btn btn-sm btn-danger me-2"
                  @click="addImage(index)"
                >
                  Upload
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-danger"
                  @click="image.name?removeImage(index):deleteImage(index)"
                >
                  Remove
                </button>
              </div>
            </li>
          </ul>
        </div>

        <div class="mb-3">
          <button type="submit" class="btn btn-success">Update Room</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style>
label {
  margin-bottom: 0;
  font-size: 1rem;
  float: left;
  padding-left: 0.5rem;
}
select {
  border: 1px solid #eee;
  background: #f9f9f9;
  width: 100%;
  padding: 0 30px;
  height: 60px;
  border-radius: 4px;
  color: #000;
  font-size: 13px;
  -webkit-appearance: none;
  text-align: left;
  font-family: var(--secondary-font);
}
input[type="file"] {
  padding-top: 1.4rem;
}
</style>
