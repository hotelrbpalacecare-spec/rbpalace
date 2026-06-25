<script setup></script>

<template>
  <div class="col-lg-3">
    <div class="main-sidebar-widget">
      <div class="category-widget">
        <ul class="cat-item">
          <li><RouterLink class="active" to="/admin/bookings">Manage Bookings</RouterLink></li>
          <li><RouterLink to="/admin/users">Manage Users</RouterLink></li>
          <li><RouterLink to="/admin/rooms">Manage Rooms</RouterLink></li>
          <li><RouterLink to="/admin/event-spaces">Manage Event Spaces</RouterLink></li>
          <li><RouterLink to="/admin/categories">Manage Categories</RouterLink></li>
          <li><RouterLink to="/admin/job-applications">Job Applications</RouterLink></li>
          <!-- <li><RouterLink to="/admin/rooms/add">Add Room</RouterLink></li>
          <li><RouterLink to="/admin/amenities/add">Add Amenities</RouterLink></li> -->
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
