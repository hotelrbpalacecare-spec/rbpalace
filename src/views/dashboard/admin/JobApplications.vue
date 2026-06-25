<script setup>
import { onMounted, ref } from "vue";
import DataTable from "datatables.net-dt";
import axios from "axios";
import { userStore } from "@/stores/userStore";

const jobapplications = ref([]);
const newJobApplication = ref("");
const editingJobApplication = ref(null);
const editedJobApplicationName = ref("");

const backendUrl = ref(import.meta.env.VITE_API_URL);

const store = userStore();

// Initialize DataTable
const initializeDataTable = () => {
  const existingTable = DataTable.tables("#jobApplicationTable");
  if (existingTable.length) {
    existingTable[0].destroy();
  }
  new DataTable("#jobApplicationTable");
};

// Fetch all jobapplications from the API
const fetchJobApplications = async () => {
  try {
    const response = await axios.get( import.meta.env.VITE_API_URL + `careers`,{headers:{Authorization:store.user.token}});
    
    jobapplications.value = response.data;
  } catch (error) {
    console.error("Error fetching Job Applications:", error);
  }
};


// Delete a jobapplication
const deleteJobApplication = async (id) => {
  if (!confirm("Are you sure you want to delete this job application?")) return;
  try {
    await axios.delete( import.meta.env.VITE_API_URL + `careers/${id}`, {
      headers: {
        Authorization: store.user.token,
      },
    });
    alert("Job Application deleted successfully!");
    jobapplications.value = jobapplications.value.filter(
      (jobapplication) => jobapplication.id !== id
    );
  } catch (error) {
    console.error("Error deleting job application:", error);
    alert("Failed to delete job application. Please try again.");
  }
};

onMounted(() => {
  fetchJobApplications();
});
</script>

<template>
  <div class="card">
    <div class="card-body">
      <h3 class="tbc_subtitle mb-0">Manage Job Applications</h3>


      <!-- JobApplications Table -->
      <table
        id="jobApplicationTable"
        class="display table table-striped table-hover my-3"
      >
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Contact</th>
            <th>Positiion</th>
            <th>Resume</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="application in jobapplications" :key="application.id">
            <td>{{ application.id }}</td>
            <td>
              <span>{{ application.name }}</span>
            </td>
            <td>
              <span>{{ application.email }}</span>
            </td>
            <td>
              <span>{{ application.contact }}</span>
            </td>
            <td>
              <span>{{ application.position }}</span>
            </td>
            <td>
              <span><a :href="backendUrl +application.resume_url" target="_blank">Link</a></span>
            </td>
            <td>
              <div >
                <button
                  @click="deleteJobApplication(application.id)"
                  class="dwonload_btn mt-0 me-1"
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style>
#jobApplicationTable {
  font-size: 1rem !important;
}
</style>
