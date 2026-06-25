<script setup>
import { onMounted, ref } from "vue";
import DataTable from "datatables.net-dt";
import axios from "axios";
import { userStore } from "@/stores/userStore";

const categories = ref([]);
const newCategory = ref("");
const editingCategory = ref(null);
const editedCategoryName = ref("");

const store = userStore();

// Initialize DataTable
const initializeDataTable = () => {
  const existingTable = DataTable.tables("#categoryTable");
  if (existingTable.length) {
    existingTable[0].destroy();
  }
  new DataTable("#categoryTable");
};

// Fetch all categories from the API
const fetchCategories = async () => {
  try {
    const response = await axios.get( import.meta.env.VITE_API_URL + `room-categories`);
    categories.value = response.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
  }
};

// Add a new category
const addCategory = async () => {
  if (!newCategory.value.trim()) {
    alert("Please enter a category name.");
    return;
  }
  try {
    const response = await axios.post(
       import.meta.env.VITE_API_URL + `room-categories`,
      {
        name: newCategory.value.trim(),
      },
      {
        headers: {
          Authorization: store.user.token,
        },
      }
    );
    alert("Category added successfully!");
    newCategory.value = ""; // Clear input field
    categories.value = categories.value.push(response.data.category); // Add new category to the list
  } catch (error) {
    console.error("Error adding category:", error);
    alert("Failed to add category. Please try again.");
  }
};

// Delete a category
const deleteCategory = async (id) => {
  if (!confirm("Are you sure you want to delete this category?")) return;
  try {
    await axios.delete( import.meta.env.VITE_API_URL + `room-categories/${id}`, {
      headers: {
        Authorization: store.user.token,
      },
    });
    alert("Category deleted successfully!");
    categories.value = categories.value.filter(
      (category) => category.id !== id
    );
  } catch (error) {
    console.error("Error deleting category:", error);
    alert("Failed to delete category. Please try again.");
  }
};

// Start editing a category
const startEditing = (category) => {
  editingCategory.value = category.id;
  editedCategoryName.value = category.name;
};

// Save edits to a category
const saveEdit = async () => {
  if (!editedCategoryName.value.trim()) {
    alert("Please enter a category name.");
    return;
  }
  try {
    await axios.put(
       import.meta.env.VITE_API_URL + `room-categories/${editingCategory.value}`,
      { name: editedCategoryName.value.trim() },
      {
        headers: {
          Authorization: store.user.token,
        },
      }
    );
    alert("Category updated successfully!");
    const updatedCategory = categories.value.find(
      (category) => category.id === editingCategory.value
    );
    updatedCategory.name = editedCategoryName.value.trim();
    editingCategory.value = null; // Exit edit mode
  } catch (error) {
    console.error("Error updating category:", error);
    alert("Failed to update category. Please try again.");
  }
};

// Cancel editing
const cancelEdit = () => {
  editingCategory.value = null;
};
onMounted(() => {
  fetchCategories();
});
</script>

<template>
  <div class="card">
    <div class="card-body">
      <h3 class="tbc_subtitle mb-0">Manage Categories</h3>

      <!-- Add Category Form -->
      <form @submit.prevent="addCategory" class="comment-form">
        <div class="container">
          <div class="row">
            <div class="col-lg-8">
              <div class="mb-3">
                <input
                  type="text"
                  v-model="newCategory"
                  class="form-control"
                  placeholder="Enter category name"
                  required
                />
              </div>
            </div>

            <div class="col-lg-4">
              <div class="mb-3">
                <button type="submit" class="btn btn-primary">Add New</button>
              </div>
            </div>
          </div>
        </div>
      </form>

      <!-- Categories Table -->
      <table
        id="categoryTable"
        class="display table table-striped table-hover mb-3"
      >
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="category in categories" :key="category.id">
            <td>{{ category.id }}</td>
            <td>
              <!-- Check if editing this category -->
              <div v-if="editingCategory === category.id">
                <input
                  type="text"
                  v-model="editedCategoryName"
                  class="form-control"
                />
              </div>
              <span v-else>{{ category.name }}</span>
            </td>
            <td>
              <div v-if="editingCategory === category.id">
                <button @click="saveEdit" class="btn btn-success btn-sm">
                  Save
                </button>
                <button @click="cancelEdit" class="btn btn-secondary btn-sm">
                  Cancel
                </button>
              </div>
              <div v-else>
                <button
                  @click="startEditing(category)"
                  class="dwonload_btn mt-0 me-1"
                >
                  Edit
                </button>
                <button
                  @click="deleteCategory(category.id)"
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
#categoryTable {
  font-size: 1rem !important;
}
</style>
