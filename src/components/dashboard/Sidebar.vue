<script setup>
import DataTable from "datatables.net-dt";
import Select from "datatables.net-select";
import { onMounted, ref } from "vue";
import axios from "axios";
import { userStore } from "@/stores/userStore";

// Initialize DataTable plugins
// DataTable.use(Select);

const initializeDataTable = () => {
  new DataTable("#bookingsTable");
};

const store = userStore();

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
const bookings = ref([]);

onMounted(async () => {
  // Any additional initialization needed
  try{

    let r = await axios.get( import.meta.env.VITE_API_URL+"bookings",{headers:{Authorization:store.user.token}});
    
    bookings.value = r.data.bookings || [];
    
    document
    .querySelector(".dataTables_filter input")
    .classList.add("form-control");
    document
    .querySelector(".dataTables_length select")
    .classList.add("form-select");
  }catch(error){
    console.error("Error fetching Bookings:", error);
  }finally {
    setTimeout(initializeDataTable, 0); // Initialize DataTable after DOM is updated
  }
});

const cancelBooking = async (bookingId) => {
  if (confirm("Are you sure you want to Cancel this Booking?")) {
    try {
      await axios.delete( import.meta.env.VITE_API_URL + `bookings/${bookingId}`,{headers:{Authorization:store.user.token}}); 
      
      alert("Booking Cancelled successfully!");

      bookings.value = bookings.value.map((booking) => {if(booking.id === bookingId){
        booking.status = "cancelled";
      }
      return booking;
      });  
    } catch (error) {
      console.error("Error deleting booking:", error);
      alert("Failed to delete booking. Please try again.");
    }
  }
};

</script>

<template>
  <div class="content">
    <div class="content-section">
      <div class="container">
        <div class="row">
          <div class="col-lg-12">
            <div class="card">
              <div class="card-body">
                <table
                  :options="options"
                  id="bookingsTable"
                  class="display table table-striped table-hover"
                >
                  <thead>
                    <tr>
                      <th>Id</th>
                      <th>Room Name</th>
                      <th>Room Description</th>
                      <th>No. of Rooms</th>
                      <th>No. of Guests</th>
                      <th>Price</th>
                      <th>Booking Date</th>
                      <th>Sub Total</th>
                      <th>Total Tax</th>
                      <th>Total Amount</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="booking in bookings" :key="booking.id">
                      <td>{{booking?.id}}</td>
                      <td>{{booking?.room?.name}}</td>
                      <td>{{booking?.room?.description}}</td>
                      <td>{{booking?.noOfRooms}}</td>
                      <td>{{booking?.noOfGuests}}</td>
                      <td>{{booking?.room[booking?.category]}}</td>
                      <td>{{new Date(booking.check_in).toLocaleDateString() + " - " + new Date(booking.check_out).toLocaleDateString()}}</td>
                      <td>{{booking?.subTotal}}</td>
                      <td>{{booking?.totalTax}}</td>
                      <td>{{booking?.totalAmount}}</td>
                      <td><button
                          class="btn"
                          style="
                            padding: 0px 1rem;
                            margin-top: 0px;
                            line-height: 0;
                            height: 2rem;
                          "
                          v-if="booking?.status!=='cancelled' && new Date(booking.check_in)> new Date()"
                          @click="cancelBooking(booking.id)"
                        >
                          CANCEL
                        </button>
                        <p v-else-if="booking?.status==='cancelled'" >Cancelled</p>
                        <p v-else>Confirmed</p>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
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

<style>
/* DataTable Container Styles */
.card {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.card-body {
  padding: 1.5rem;
}

/* Table Header and Footer */
.datatable-header,
.datatable-footer {
  padding: 1rem 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Search Input Styling */
.dt-input {
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 0.375rem 0.75rem;
  margin-left: 0.5rem;
  transition: border-color 0.15s ease-in-out;
}

.dt-input:focus {
  border-color: #80bdff;
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

/* Length Menu Styling */
.dataTables_length select {
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 0.375rem 1.75rem 0.375rem 0.75rem;
  margin: 0 0.5rem;
}

/* Table Styling */
.table {
  width: 100%;
  margin-bottom: 1rem;
  border-collapse: collapse;
}

.table thead th {
  border-bottom: 2px solid #dee2e6;
  padding: 0.75rem;
  font-weight: 600;
  background-color: #f8f9fa;
}

.table tbody td {
  padding: 0.75rem;
  border-top: 1px solid #dee2e6;
  vertical-align: middle;
}

/* Striping */
.table-striped tbody tr:nth-of-type(odd) {
  background-color: rgba(0, 0, 0, 0.02);
}

/* Hover Effects */
.table-hover tbody tr:hover {
  background-color: rgba(0, 0, 0, 0.04);
}

/* Pagination Styling */
.dataTables_paginate {
  margin-top: 1rem;
}
.datatable {
  font-size: 1rem !important;
}

tr th {
  background-color: var(--main-color) !important;
  border: 1px solid black;
}
tr td {
  border: 1px solid black;
}
.dt-paging-button {
  padding: 0.375rem 0.75rem;
  margin-left: 2px;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  cursor: pointer;
  background-color: #fff;
}

.dt-paging-button:hover {
  background-color: #e9ecef;
  border-color: #dee2e6;
}

.dt-paging-button.current {
  background-color: #007bff;
  border-color: #007bff;
  color: #fff;
}

/* Responsive Adjustments */
@media (max-width: 768px) {
  .datatable-header,
  .datatable-footer {
    flex-direction: column;
    gap: 1rem;
  }

  .dataTables_filter,
  .dataTables_length {
    text-align: left;
    width: 100%;
  }

  .dataTables_filter input {
    width: 100%;
    margin-left: 0;
    margin-top: 0.5rem;
  }
}

/* Loading State */
.dataTables_processing {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 1rem;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>
