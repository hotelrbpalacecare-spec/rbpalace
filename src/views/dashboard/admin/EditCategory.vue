<script setup>
import { onMounted, ref } from "vue";
import DataTable from "datatables.net-dt";
import axios from "axios";
 ;
const rooms = ref([]); // Reactive reference for fetched data

const backendUrl = import.meta.env.VITE_API_URL;

const initializeDataTable = () => {
  new DataTable("#roomTable");
};

onMounted(async () => {
  try {
    // Fetch rooms data
    const response = await axios.get( backendUrl + `rooms`);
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
    <div class="card-body" style="overflow-x: auto;">
      <h3 class="tbc_subtitle">Manage Rooms</h3>
      <a href="addroom"></a>
      <table id="roomTable" class="display table table-striped table-hover">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Description</th>
            <th>Slug</th>
            <th>EP Price</th>
            <th>CP Single Price</th>
            <th>CP Double Price</th>
            <th>Map Single Price</th>
            <th>Map Double Price</th>
            <th>Status</th>
            <th>Amenities</th>
            <th>Images</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="room in rooms" :key="room.id">
            <td>{{ room.id }}</td>
            <td>{{ room.name }}</td>
            <td>{{ room.description }}</td>
            <td>{{ room.slug }}</td>
            <td>{{ room.cp_price }}</td>
            <td>{{ room.cp_single_price }}</td>
            <td>{{ room.cp_double_price }}</td>
            <td>{{ room.map_single_price }}</td>
            <td>{{ room.map_double_price }}</td>
            <td>{{ room.status }}</td>
            <td>
              <!-- Display amenities as a comma-separated list -->
              {{
                room.room_amenities
                  .map((amenity) => amenity.amenity_name)
                  .join(", ") || "N/A"
              }}
            </td>
            <td>
              <!-- Display images as thumbnails -->
              <div v-for="image in room.room_images" :key="image.id">
                <img
                  :src=" backendUrl+image?.image_url"
                  alt="Room Image"
                  class="img-thumbnail"
                  style="max-width: 100px"
                />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>


<style>
#roomTable{
  font-size: 1rem !important;
}
</style>