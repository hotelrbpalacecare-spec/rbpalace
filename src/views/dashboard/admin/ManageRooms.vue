<script setup>
import { onMounted, ref } from "vue";
import DataTable from "datatables.net-dt";
import axios from "axios";
import { userStore } from "@/stores/userStore";
const backendUrl = import.meta.env.VITE_API_URL ;

const rooms = ref([]); // Reactive reference for fetched data

// Initialize DataTable
const initializeDataTable = () => {
  new DataTable("#roomTable");
};
const store = userStore();
axios.defaults.headers.common['Authorization'] = store.user.token;

// Delete Room Functionality
const deleteRoom = async (roomId) => {
  if (confirm("Are you sure you want to delete this room?")) {
    try {
      await axios.delete( backendUrl + `rooms/${roomId}`); // Adjust API endpoint as needed
      alert("Room deleted successfully!");
      rooms.value = rooms.value.filter((room) => room.id !== roomId); // Remove deleted room from UI
    } catch (error) {
      console.error("Error deleting room:", error);
      alert("Failed to delete room. Please try again.");
    }
  }
};

// Fetch and populate rooms data
onMounted(async () => {
  try {
    const response = await axios.get( backendUrl + `rooms/admin`,{headers:{Authorization:store.user.token}}); // Fetch rooms data
    rooms.value = response.data.rooms; // Populate reactive data
  } catch (error) {
    console.error("Error fetching rooms:", error);
  } finally {
    setTimeout(initializeDataTable, 0); // Initialize DataTable after DOM is updated
  }
});
</script>

<template>
  <div class="card">
    <div class="card-body" style="overflow-x: scroll;"> 
      <h3 style="margin-bottom: 0" class="tbc_subtitle mt-3">Manage Rooms</h3>
      <a
        href="/admin/rooms/add"
        style="float: right"
        class="btn fl-btn custom-scroll-link mt-0 mb-3"
      >
        Add new
      </a>
      <table
        id="roomTable"
        class="display table table-striped table-hover mt-2"
      >
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <!-- <th>Description</th> -->
            <th>Slug</th>
            <th>EP Price</th>
            <th>CP Single Price</th>
            <th>CP Double Price</th>
            <th>Map Single Price</th>
            <th>Map Double Price</th>
            <th>Status</th>
            <th>Amenities</th>
            <th>Images</th>
            <th>Actions</th> <!-- Added Actions Column -->
          </tr>
        </thead>
        <tbody>
          <tr v-for="room in rooms" :key="room.id">
            <td>{{ room.id }}</td>
            <td>{{ room.name }}</td>
            <!-- <td>{{ room.description }}</td> -->
            <td>{{ room.slug }}</td>
            <td>{{ room.cp_price }}</td>
            <td>{{ room.cp_single_price }}</td>
            <td>{{ room.cp_double_price }}</td>
            <td>{{ room.map_single_price }}</td>
            <td>{{ room.map_double_price }}</td>
            <td>{{ room.status }}</td>
            <td>
              {{
                room.room_amenities
                  .map((amenity) => amenity.amenity_name)
                  .join(", ") || "N/A"
              }}
            </td>
            <td>
              <div v-for="image in room.room_images" :key="image.id">
                <img
                  :src=" backendUrl + image?.image_url"
                  alt="Room Image"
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
                :href="'/admin/rooms/update/' + room.slug">Update</a>
              
                <button
                  class="btn"
                  style="
                    padding: 0px 1rem;
                    margin-top: 0px;
                    line-height: 0;
                    height: 2rem;
                  "
                  @click="deleteRoom(room.id)"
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
#roomTable {
  font-size: 1rem !important;
}
</style>
