<script setup>
import DataTable from "datatables.net-vue3";
import Select from "datatables.net-select";
import { onMounted } from "vue";
import Sidebar from "@/components/dashboard/Sidebar.vue";
import AdminSidebar from "@/components/dashboard/AdminSidebar.vue";
import "@/assets/css/table.css";
import AdminView from "./AdminView.vue";
// Initialize DataTable plugins
DataTable.use(Select);

// DataTable options
const options = {
  responsive: true,
  dom: '<"datatable-header"fl>rt<"datatable-footer"ip>',
  language: {
    search: "_INPUT_",
    searchPlaceholder: "Search...",
    lengthMenu: "Show _MENU_ entries",
    info: "Showing _START_ to _END_ of _TOTAL_ entries",
    paginate: {
      first: "First",
      last: "Last",
      next: "→",
      previous: "←",
    },
  },
  order: [[0, "asc"]],
  pageLength: 10,
  lengthMenu: [
    [10, 25, 50, -1],
    [10, 25, 50, "All"],
  ],
  autoWidth: false,
};

onMounted(() => {
  // Any additional initialization needed
  document
    ?.querySelector(".dataTables_filter input")
    ?.classList?.add("form-control");
  document
    ?.querySelector(".dataTables_length select")
    ?.classList?.add("form-select");
});
</script>

<template>
  <div class="card">
    <div class="card-body" style="overflow-x: auto;">
      <h3 class="tbc_subtitle">Manage Amenities</h3>
      <DataTable
        :options="options"
        class="display table table-striped table-hover"
      >
        <thead>
          <tr>
            <th>First</th>
            <th>Second</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>First</td>
            <td>Second</td>
          </tr>
        </tbody>
      </DataTable>
    </div>
  </div>
</template>
