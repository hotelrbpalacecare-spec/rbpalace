<script setup>
import { onMounted, ref } from "vue";
import DataTable from "datatables.net-dt";
import "@/assets/css/table.css";
import axios from "axios";
import { userStore } from "@/stores/userStore";

const store = userStore();
const users = ref([]); // Reactive reference for fetched data

const initializeDataTable = () => {
  new DataTable("#userTable");
};

onMounted(async () => {
  try {
    // Fetch users data
    const response = await axios.get( import.meta.env.VITE_API_URL + `users`, {
      headers: {
        Authorization: store.user.token,
      },
    });

    users.value = response.data; // Populate reactive data
  } catch (error) {
    console.error("Error fetching users:", error);
  } finally {
    setTimeout(initializeDataTable, 0);
  }
});
</script>

<template>
  <div class="card">
    <div class="card-body" style="overflow-x: auto;">
      <h3 class="tbc_subtitle">Manage Users</h3>
      <table id="userTable" class="display table table-striped table-hover">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Contact</th>
            <th>Address</th>
            <th>Status</th>
            <th>Role</th>
            <th>Suspension Reason</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>{{ user.id }}</td>
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td>{{ user.contact }}</td>
            <td>{{ user.address || "N/A" }}</td>
            <td>{{ user.status }}</td>
            <td>{{ user.role }}</td>
            <td>{{ user.suspension_reason || "N/A" }}</td>
            <td>
              <button
                class="btn"
                style="
                  padding: 0px;
                  margin-top: 0px;
                  line-height: 0;
                  height: 2rem;
                "
              >
                SUSPEND
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style>

</style>
