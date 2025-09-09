<script setup>
definePageMeta({
  middleware: "auth",
});

import { ref, onMounted, onBeforeUnmount } from "vue";
import BaseTable from "~/components/BaseTable.vue";

const users = ref([]);
const loading = ref(true);
const error = ref(null);
const activeDropdown = ref(null);

onMounted(async () => {
  try {
    const res = await fetch("https://fakestoreapi.com/users");
    if (!res.ok) throw new Error("Failed to fetch users");
    users.value = await res.json();
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

// Detect click outside dropdown
function handleClickOutside(event) {
  // Jika dropdown aktif dan klik bukan pada tombol/dropdown
  if (
    activeDropdown.value !== null &&
    !event.target.closest(".dropdown-action")
  ) {
    activeDropdown.value = null;
  }
}

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});
onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});

function toggleDropdown(id) {
  activeDropdown.value = activeDropdown.value === id ? null : id;
}

function viewDetail(user) {
  alert(`Detail User: ${user.username}`);
}

function editUser(user) {
  alert(`Edit User: ${user.username}`);
}

function deleteUser(user) {
  alert(`Delete User: ${user.username}`);
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">👤 Users</h1>

    <div v-if="loading">Loading users...</div>
    <div v-else-if="error" class="text-red-500">Error: {{ error }}</div>
    <div v-else-if="users.length === 0">No users found.</div>

    <BaseTable
      v-else
      :headers="['ID', 'Username', 'Email', 'Name', 'City']"
      :rows="users"
      :rowKeys="['id', 'username', 'email', 'name.firstname', 'address.city']"
      :enable-actions="true"
      :enable-create="true"
    >
      <!-- Tombol create -->
      <template #create>
        <button
          class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
          @click="alert('Create User')"
        >
          + Create User
        </button>
      </template>

      <!-- Dropdown actions -->
      <template #actions="{ row }">
        <div class="relative inline-block dropdown-action">
          <button
            class="px-2 py-1 rounded hover:bg-gray-100"
            @click.stop="toggleDropdown(row.id)"
          >
            ⋮
          </button>

          <div
            v-if="activeDropdown === row.id"
            class="absolute right-0 mt-1 w-32 bg-white border rounded shadow-lg z-10"
          >
            <button
              class="block w-full px-3 py-1 text-left hover:bg-gray-100"
              @click="viewDetail(row)"
            >
              View
            </button>
            <button
              class="block w-full px-3 py-1 text-left hover:bg-gray-100"
              @click="editUser(row)"
            >
              Edit
            </button>
            <button
              class="block w-full px-3 py-1 text-left text-red-600 hover:bg-gray-100"
              @click="deleteUser(row)"
            >
              Delete
            </button>
          </div>
        </div>
      </template>
    </BaseTable>
  </div>
</template>
