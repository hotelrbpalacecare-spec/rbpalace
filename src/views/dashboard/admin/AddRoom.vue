<script setup>
import { onMounted, ref } from "vue";
import axios from "axios";
import { userStore } from "@/stores/userStore";
import { useRouter } from "vue-router";

const roomForm = ref({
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

const categories = ref([]); // Categories fetched from the API
const newAmenity = ref("");
const newImages = ref([]); // Temporary image storage before upload
const store = userStore();
const router = useRouter();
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
const addAmenity = () => {
  if (newAmenity.value.trim() !== "") {
    roomForm.value.amenities.push(newAmenity.value.trim());
    newAmenity.value = ""; // Clear input
  }
};

// Remove an amenity
const removeAmenity = (index) => {
  roomForm.value.amenities.splice(index, 1);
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
    const formData = new FormData();
    formData.append("name", roomForm.value.name);
    formData.append("description", roomForm.value.description);
    formData.append("slug", roomForm.value.slug);
    formData.append("cp_price", roomForm.value.cp_price);
    formData.append("cp_single_price", roomForm.value.cp_single_price);
    formData.append("cp_double_price", roomForm.value.cp_double_price);
    formData.append("map_single_price", roomForm.value.map_single_price);
    formData.append("map_double_price", roomForm.value.map_double_price);
    formData.append("status", roomForm.value.status);
    formData.append("type", roomForm.value.type);
    formData.append("category_id", roomForm.value.category_id);

    roomForm.value.amenities.forEach((amenity, index) => {
      formData.append(`amenities[${index}]`, amenity);
    });

    roomForm.value.images.forEach((image, index) => {
      formData.append(`room_images`, image);
    });

    const response = await axios.post( import.meta.env.VITE_API_URL+"rooms", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: store.user.token,
      },
    });

    alert("Room added successfully!");
    router.push("/admin/rooms");
    // Reset the form after submission
    roomForm.value = {
      name: "",
      description: "",
      slug: "",
      price: null,
      status: "available",
      category_id: null,
      amenities: [],
      images: [],
    };
    newImages.value = [];
  } catch (error) {
    console.error("Error adding room:", error);
    alert("Failed to add room. Please try again.");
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
      <h3 class="tbc_subtitle">Add New Room</h3>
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
              {{ amenity }}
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
          </ul>
        </div>

        <div class="mb-3">
          <button type="submit" class="btn btn-success">Add Room</button>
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
