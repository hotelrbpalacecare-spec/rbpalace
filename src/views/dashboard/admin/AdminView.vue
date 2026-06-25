<script setup>
import DataTable from "datatables.net-vue3";
import Select from "datatables.net-select";
import { onMounted } from "vue";
import Sidebar from "@/components/dashboard/Sidebar.vue";
import AdminSidebar from "@/components/dashboard/AdminSidebar.vue";
import "@/assets/css/table.css";
import { getTransitionRawChildren } from "vue";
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
  <!--  section  -->
  <!-- <div class="content-section parallax-section hero-section hidden-section dark-bg"> -->
  <!-- <div
      class="bg par-elem"
      data-bg="/images/bg/12.jpeg"
      data-scrollax="properties: { translateY: '25%' }"
    ></div>
    <div class="overlay"></div>
    <div class="container">
      <div class="section-title">
        <h4>Enjoy your time in our Hotel with pleasure.</h4>
        <h2>Admin Dashboard</h2>
        <div class="section-separator">
          <span><i class="fa-thin fa-gem"></i></span>
        </div>
      </div>
    </div>
    <div class="hero-section-scroll">
      <div class="mousey">
        <div class="scroller"></div>
      </div>
    </div>
    <div class="dec-corner dc_lb"></div>
    <div class="dec-corner dc_rb"></div>
    <div class="dec-corner dc_rt"></div>
    <div class="dec-corner dc_lt"></div> -->
  <!-- </div> -->
  <div class="content-section dark-bg"></div>
  <div class="content">
    <div class="content-section">
      <div class="container">
        <div class="row">
          <AdminSidebar />
          <div class="col-lg-9">
            <router-view />
          </div>
        </div>
        <div class="sc-dec" style="left: -220px; bottom: -100px"></div>
      </div>
      <div class="content-dec2 fs-wrapper"></div>
      <div class="content-dec"><span></span></div>
    </div>
    <div class="content-dec"><span></span></div>
  </div>
</template>
