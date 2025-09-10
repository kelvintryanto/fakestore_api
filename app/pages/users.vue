<script setup>
definePageMeta({
  middleware: "auth",
});

import { ref, onMounted, onBeforeUnmount } from "vue";
import BaseTable from "~/components/BaseTable.vue";
import UserModal from "~/components/UserModal.vue";

const users = ref([]);
const loading = ref(true);
const error = ref(null);
const activeDropdown = ref(null);

// Modal State
const isModalOpen = ref(false);
const modalMode = ref("create");
const modalTitle = ref("");
const selectedUser = ref({});
const modalError = ref(null);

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
  if (
    activeDropdown.value !== null &&
    !event.target.closest(".dropdown-action")
  ) {
    activeDropdown.value = null;
  }
}

onMounted(() => document.addEventListener("click", handleClickOutside));
onBeforeUnmount(() =>
  document.removeEventListener("click", handleClickOutside)
);

function toggleDropdown(id) {
  activeDropdown.value = activeDropdown.value === id ? null : id;
}

function openModal(mode, user = null) {
  modalMode.value = mode;
  modalTitle.value =
    mode === "create"
      ? "Create User"
      : mode === "edit"
      ? "Edit User"
      : mode === "detail"
      ? "User Detail"
      : "Delete User";

  if (user) {
    selectedUser.value = JSON.parse(JSON.stringify(user));
  } else {
    selectedUser.value = {
      id: users.value.length + 1,
      username: "",
      email: "",
      password: "",
      name: { firstname: "" },
      address: { city: "" },
    };
  }

  isModalOpen.value = true;
}

async function handleSubmit(user) {
  modalError.value = null;

  try {
    if (modalMode.value === "create") {
      const res = await fetch("https://fakestoreapi.com/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
      if (!res.ok) throw new Error("Failed to create user");
      users.value.push(user);
    }

    if (modalMode.value === "edit") {
      const res = await fetch(`https://fakestoreapi.com/users/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
      if (!res.ok) throw new Error("Failed to update user");
      const idx = users.value.findIndex((u) => u.id === user.id);
      if (idx !== -1) users.value[idx] = user;
    }

    if (modalMode.value === "delete") {
      const res = await fetch(`https://fakestoreapi.com/users/${user.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete user");
      users.value = users.value.filter((u) => u.id !== user.id);
    }

    isModalOpen.value = false;
  } catch (err) {
    modalError.value = err.message;
  }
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
          @click="openModal('create')"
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
              @click="openModal('detail', row)"
            >
              View
            </button>
            <button
              class="block w-full px-3 py-1 text-left hover:bg-gray-100"
              @click="openModal('edit', row)"
            >
              Edit
            </button>
            <button
              class="block w-full px-3 py-1 text-left text-red-600 hover:bg-gray-100"
              @click="openModal('delete', row)"
            >
              Delete
            </button>
          </div>
        </div>
      </template>
    </BaseTable>

    <!-- Modal -->
    <UserModal
      :isOpen="isModalOpen"
      :mode="modalMode"
      :title="modalTitle"
      :form="selectedUser"
      :error="modalError"
      @close="isModalOpen = false"
      @submit="handleSubmit"
    />
  </div>
</template>
