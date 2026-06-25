import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "@/components/dashboard/Dashboard.vue";
import AboutView from "@/views/AboutView.vue";
import ContactView from "@/views/ContactView.vue";
import HomeView from "@/views/HomeView.vue";
import LoginView from "@/views/LoginView.vue";
import RegisterView from "@/views/RegisterView.vue";
import { userStore } from "@/stores/userStore";

// Admin components

import ManageUsers from "@/views/dashboard/admin/ManageUsers.vue";
import ManageRooms from "@/views/dashboard/admin/ManageRooms.vue";
import ManageAmenities from "@/views/dashboard/admin/ManageAmenities.vue";
import AddRoom from "@/views/dashboard/admin/AddRoom.vue";
import EditRoom from "@/views/dashboard/admin/EditRoom.vue";
import AddAmenities from "@/views/dashboard/admin/AddAmenities.vue";
import EditAmenities from "@/views/dashboard/admin/EditAmenities.vue";
import ManageBookings from "@/views/dashboard/admin/ManageBookings.vue";
import AdminView from "@/views/dashboard/admin/AdminView.vue";
import ManageCategories from "@/views/dashboard/admin/ManageCategories.vue";
import AddCategory from "@/views/dashboard/admin/AddCategory.vue";
import EditCategory from "@/views/dashboard/admin/EditCategory.vue";
import RoomsView from "@/views/RoomsView.vue";
import SingleRoom from "@/views/SingleRoom.vue";
import CareerView from "@/views/CareerView.vue";
import JobApplications from "@/views/dashboard/admin/JobApplications.vue";
import ManageEventSpaces from "@/views/dashboard/admin/ManageEventSpaces.vue";
import AddEventSpace from "@/views/dashboard/admin/AddEventSpace.vue";
import EditEventSpaces from "@/views/dashboard/admin/EditEventSpaces.vue";
import UpdateRoom from "@/views/dashboard/admin/UpdateRoom.vue";
import UpdateEventSpace from "@/views/dashboard/admin/UpdateEventSpace.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: HomeView,
    meta: {
      requiresPreload: true,
      title: "Home",
    },
  },
  {
    path: "/about",
    name: "About",
    component: AboutView,
    meta: {
      requiresPreload: true,
      title: "About Us",
    },
  },
  {
    path: "/rooms",
    name: "Rooms",
    component: RoomsView,
    meta: {
      requiresPreload: true,
      title: "Rooms",
    },
  },
  {
    path: "/rooms/:slug",
    name: "Room Detail",
    component: SingleRoom,
    meta: {
      requiresPreload: true,
      title: "Room Details ",
    },
    props: true,
  },
  {
    path: "/event-spaces/:slug",
    name: "Event Space Detail",
    component: SingleRoom,
    meta: {
      requiresPreload: true,
      title: "Event Space Details ",
    },
    props: true,
  },
  {
    path: "/contact",
    name: "Contact",
    component: ContactView,
    meta: {
      requiresPreload: true,
      title: "Contact Us",
    },
  },
  {
    path: "/careers",
    name: "Careers",
    component: CareerView,
    meta: {
      requiresPreload: true,
      title: "Careers",
    },
  },
  {
    path: "/login",
    name: "Login",
    component: LoginView,
    meta: {
      title: "Login",
    },
  },
  {
    path: "/logout",
    name: "Logout",
    beforeEnter: async (to, from, next) => {
      const store = userStore();

      // Remove token from localStorage
      localStorage.removeItem("user");

      // Reset user store
      store.logout();

      to.name = "Home";
      // Redirect to home page
      next({ name: "Home" });
    },
  },

  {
    path: "/register",
    name: "Register",
    component: RegisterView,
    meta: {
      title: "Register",
    },
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: Dashboard,
    meta: {
      requiresPreload: true,
      requiresAuth: true,
      title: "Dashboard",
    },
  },
  // Admin routes
  {
    path: "/admin",
    name: "Admin",
    component: AdminView,
    meta: {
      requiresAuth: true,
      requiresAdmin: true,
      title: "Admin Dashboard",
    },
    children: [
      {
        path: "bookings",
        name: "ManageBookings",
        component: ManageBookings,
        meta: {
          title: "Manage Bookings",
          requiresAuth: true,
          requiresAdmin: true,
        },
      },
      {
        path: "users",
        name: "ManageUsers",
        component: ManageUsers,
        meta: {
          title: "Manage Users",
          requiresAuth: true,
          requiresAdmin: true,
        },
      },
      {
        path: "rooms",
        name: "ManageRooms",
        component: ManageRooms,
        meta: {
          title: "Manage Rooms",
          requiresAuth: true,
          requiresAdmin: true,
        },
      },
      {
        path: "rooms/add",
        name: "AddRoom",
        component: AddRoom,
        meta: {
          title: "Add Room",
          requiresAuth: true,
          requiresAdmin: true,
        },
      },
      {
        path: "rooms/update/:slug",
        name: "UpdateRoom",
        component: UpdateRoom,
        meta: {
          requiresPreload: true,
          title: "Update Room",
          requiresAuth: true,
          requiresAdmin: true,
        },
        props: true,
      },
      {
        path: "rooms/edit/:id",
        name: "EditRoom",
        component: EditRoom,
        meta: {
          title: "Edit Room",
          requiresAuth: true,
          requiresAdmin: true,
        },
      },

      {
        path: "event-spaces",
        name: "ManageEventSpaces",
        component: ManageEventSpaces,
        meta: {
          title: "Manage Event Spaces",
          requiresAuth: true,
          requiresAdmin: true,
        },
      },
      {
        path: "event-spaces/add",
        name: "AddEventSpace",
        component: AddEventSpace,
        meta: {
          title: "Add Event Space",
          requiresAuth: true,
          requiresAdmin: true,
        },
      },
      {
        path: "event-spaces/update/:slug",
        name: "UpdateEventSpace",
        component: UpdateEventSpace,
        meta: {
          requiresPreload: true,
          title: "Update Event Space",
          requiresAuth: true,
          requiresAdmin: true,
        },
        props: true,
      },
      {
        path: "categories",
        name: "ManageCategories",
        component: ManageCategories,
        meta: {
          title: "Manage Categories",
          requiresAuth: true,
          requiresAdmin: true,
        },
      },
      {
        path: "job-applications",
        name: "JobApplications",
        component: JobApplications,
        meta: {
          title: "Job Applications",
          requiresAuth: true,
          requiresAdmin: true,
        },
      },
      {
        path: "categories/add",
        name: "AddCategories",
        component: AddCategory,
        meta: {
          title: "Add Categories",
          requiresAuth: true,
          requiresAdmin: true,
        },
      },
      {
        path: "categories/edit/:id",
        name: "EditCategories",
        component: EditCategory,
        meta: {
          title: "Edit Categories",
          requiresAuth: true,
          requiresAdmin: true,
        },
      },
      {
        path: "amenities/add",
        name: "AddAmenities",
        component: AddAmenities,
        meta: {
          title: "Add Amenities",
          requiresAuth: true,
          requiresAdmin: true,
        },
      },
      {
        path: "amenities/edit/:id",
        name: "EditAmenities",
        component: EditAmenities,
        meta: {
          title: "Edit Amenities",
          requiresAuth: true,
          requiresAdmin: true,
        },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
});

// Navigation guards
router.beforeEach(async (to, from, next) => {
  // Update document title
  document.title = `${to.meta.title}`;

  const store = userStore();

  // Handle authentication and admin access
  if (to.meta.requiresAuth || to.meta.requiresAdmin) {
    if (!store.user.isLoggedIn) {
      next({
        name: "Login",
        query: { redirect: to.fullPath },
      });
      return;
    }

    // Check for admin rights if required
    if (to.meta.requiresAdmin && !store.user.role == "admin") {
      next({ name: "Dashboard" }); // Redirect non-admin users to dashboard
      return;
    }
  }

  next();
});

export default router;
