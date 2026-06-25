<script setup>
import DataTable from "datatables.net-dt";
import { onMounted, ref } from "vue";
import "@/assets/css/table.css";
import axios from "axios";
import { userStore } from "@/stores/userStore";

// Initialize DataTable plugins
const initializeDataTable = () => {
  new DataTable("#bookingsTable");
};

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

const store = userStore();
const bookings = ref([]); // Reactive reference



onMounted(async () => {
  try {
    document
      ?.querySelector(".dataTables_filter input")
      ?.classList?.add("form-control");
    document
      ?.querySelector(".dataTables_length select")
      ?.classList?.add("form-select");
    // Fetch users data
    const bookingData = await axios.get( import.meta.env.VITE_API_URL + `bookings`, {
      headers: {
        Authorization: store.user.token,
      },
    });

    // Assign data to users.value
    bookings.value = bookingData.data.bookings;
  } catch (error) {
    console.error("Error fetching users:", error);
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
  <div class="card">
    <div class="card-body" style="overflow-x: auto;">
      <h3 class="tbc_subtitle">Manage Bookings</h3>

      <!-- Table rendering -->
      <table
        :options="options"
        id="bookingsTable"
        class="display table table-striped table-hover">
      <!-- <table class="display table table-striped table-hover"> -->
        <thead>
          <tr>
            <th>Id</th>
            <th>Room Name</th>
            <th>Room Category</th>
            <th>Room Description</th>
            <th>No. of Rooms</th>
            <th>No. of Guests</th>
            <th>Price</th>
            <th>Booking Date</th>
            <th>User Name</th>
            <th>User Email</th>
            <th>User Contact</th>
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
            <td>{{booking?.room?.type=="eventSpace"?"N/A": booking?.category==="cp_price"?"EP Price":booking?.category==="cp_single_price"?"CP Single Price":booking?.category==="cp_double_price"?"CP Double Price":booking?.category==="map_single_price"?"Map Single Price":"Map Double Price"}}</td>
            <td>{{booking?.room?.description}}</td>
            <td>{{booking?.room?.type=="eventSpace"?"N/A":booking?.noOfRooms}}</td>
            <td>{{booking?.noOfGuests}}</td>
            <td>{{booking?.room && booking?.room[booking?.category]}}</td>
            <td>{{new Date(booking.check_in).toLocaleDateString() + " - " + new Date(booking.check_out).toLocaleDateString()}}</td>
            <td>{{booking?.User.name}}</td>
            <td>{{booking?.User.email}}</td>
            <td>{{booking?.User.contact}}</td>
            <td>{{booking?.subTotal}}</td>
            <td>{{booking?.totalTax}}</td>
            <td>{{booking?.totalAmount}}</td>
            <td><button
                class="btn"
                v-if="booking?.status!=='cancelled' && new Date(booking.check_in)> new Date()"
                style="
                  padding: 0px 1rem;
                  margin-top: 0px;
                  line-height: 0;
                  height: 2rem;
                "
                @click="cancelBooking(booking.id)"
              >
                CANCEL
              </button>
              <p v-else-if="booking?.status==='cancelled'">Cancelled</p>
                <p v-else>Confirmed</p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
