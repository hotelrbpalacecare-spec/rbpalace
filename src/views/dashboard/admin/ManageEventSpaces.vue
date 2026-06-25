<script setup>
import { onMounted, ref } from "vue";
import DataTable from "datatables.net-dt";
import axios from "axios";
import { userStore } from "@/stores/userStore";
const backendUrl = import.meta.env.VITE_API_URL ;

const eventSpaces = ref([]); // Reactive reference for fetched data

// Initialize DataTable
const initializeDataTable = () => {
  new DataTable("#eventSpaceTable");
};
const store = userStore();
axios.defaults.headers.common['Authorization'] = store.user.token;

// Delete Room Functionality
const deleteEventSpace = async (eventSpaceId) => {
  if (confirm("Are you sure you want to delete this room?")) {
    try {
      await axios.delete( backendUrl + `rooms/${eventSpaceId}`); // Adjust API endpoint as needed
      alert("Event Space deleted successfully!");
      eventSpaces.value = eventSpaces.value.filter((room) => room.id !== eventSpaceId); // Remove deleted room from UI
      
    } catch (error) {
      console.error("Error deleting Event Space:", error);
      alert("Failed to delete Event Space. Please try again.");
    }
  }
};

// Fetch and populate rooms data
onMounted(async () => {
  try {
    const response = await axios.get( backendUrl + `rooms/admin?type=eventSpace`,{headers:{Authorization:store.user.token}}); // Fetch rooms data
    

    eventSpaces.value = response.data.rooms; // Populate reactive data
  } catch (error) {
    console.error("Error fetching Event Spaces:", error);
  } finally {
    setTimeout(initializeDataTable, 0); // Initialize DataTable after DOM is updated
  }
});
</script>

<template>
  <div class="card">
    <div class="card-body" style="overflow-x: scroll;"> 
      <h3 style="margin-bottom: 0" class="tbc_subtitle mt-3">Manage Event Spaces</h3>
      <a
        href="/admin/event-spaces/add"
        style="float: right"
        class="btn fl-btn custom-scroll-link mt-0 mb-3"
      >
        Add new
      </a>
      <table
        id="eventSpaceTable"
        class="display table table-striped table-hover mt-2"
      >
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Description</th>
            <th>Slug</th>
            <th>Price</th>
            <th>Status</th>
            <th>Amenities</th>
            <th>Images</th>
            <th>Actions</th> <!-- Added Actions Column -->
          </tr>
        </thead>
        <tbody>
          <tr v-for="eventSpace in eventSpaces" :key="eventSpace.id">
            <td>{{ eventSpace.id }}</td>
            <td>{{ eventSpace.name }}</td>
            <td>{{ eventSpace.description }}</td>
            <td>{{ eventSpace.slug }}</td>
            <td>{{ eventSpace.cp_price }}</td>
            <td>{{ eventSpace.status }}</td>
            <td>
              {{
                eventSpace.room_amenities
                  .map((amenity) => amenity.amenity_name)
                  .join(", ") || "N/A"
              }}
            </td>
            <td>
              <div v-for="image in eventSpace.room_images" :key="image.id">
                <img
                  :src=" backendUrl + image?.image_url"
                  alt="Event Space Image"
                  class="img-thumbnail"
                  style="max-width: 100px"
                />
              </div>
            </td>
            <td>
              <!-- Delete Button -->
              <a 
                class="btn"
                style="
                  padding: 0px 1rem;
                  margin-bottom:10px;
                  line-height: 2;
                  font-size: .85rem;
                  height: 2rem;
                "
                :href="'/admin/event-spaces/update/' + eventSpace.slug">Update</a>

              <button
                class="btn"
                style="
                  padding: 0px 1rem;
                  margin-top: 0px;
                  line-height: 0;
                  height: 2rem;
                "
                @click="deleteEventSpace(eventSpace.id)"
              >
                DELETE
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style>
/* Table styling */
#eventSpaceTable {
  font-size: 1rem !important;
}
</style>
