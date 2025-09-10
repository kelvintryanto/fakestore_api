<script setup>
definePageMeta({
  middleware: "auth",
});

import { ref, onMounted, onBeforeUnmount } from "vue";
import ProductModal from "~/components/ProductModal.vue";

const products = ref([]);
const loading = ref(true);
const error = ref(null);
const activeDropdown = ref(null);

// Modal State
const isModalOpen = ref(false);
const modalMode = ref("create");
const modalTitle = ref("");
const selectedProduct = ref({});
const modalError = ref(null);

onMounted(async () => {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    if (!res.ok) throw new Error("Failed to fetch products");
    products.value = await res.json();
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

function openModal(mode, product = null) {
  modalMode.value = mode;
  modalTitle.value =
    mode === "create"
      ? "Create Product"
      : mode === "edit"
      ? "Edit Product"
      : mode === "detail"
      ? "Product Detail"
      : "Delete Product";

  if (product) {
    selectedProduct.value = JSON.parse(JSON.stringify(product));
  } else {
    selectedProduct.value = {
      id: products.value.length + 1,
      title: "",
      price: 0,
      description: "",
      category: "",
      image: "",
    };
  }

  isModalOpen.value = true;
}

async function handleSubmit(product) {
  modalError.value = null;

  try {
    if (modalMode.value === "create") {
      const res = await fetch("https://fakestoreapi.com/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
      if (!res.ok) throw new Error("Failed to create product");
      products.value.push(product);
    }

    if (modalMode.value === "edit") {
      const res = await fetch(
        `https://fakestoreapi.com/products/${product.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(product),
        }
      );
      if (!res.ok) throw new Error("Failed to update product");
      const idx = products.value.findIndex((p) => p.id === product.id);
      if (idx !== -1) products.value[idx] = product;
    }

    if (modalMode.value === "delete") {
      // FakeStoreAPI delete tidak benar-benar hapus → hapus lokal saja
      products.value = products.value.filter((p) => p.id !== product.id);
    }

    isModalOpen.value = false;
  } catch (err) {
    modalError.value = err.message;
  }
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">🛒 Products</h1>

    <div v-if="loading">Loading products...</div>
    <div v-else-if="error" class="text-red-500">Error: {{ error }}</div>
    <div v-else-if="products.length === 0">No products found.</div>

    <!-- Create button -->
    <div class="my-4 text-right">
      <button
        class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        @click="openModal('create')"
      >
        + Create Product
      </button>
    </div>

    <!-- Table -->
    <table class="w-full border-collapse border">
      <thead>
        <tr class="bg-gray-100">
          <th class="border px-2 py-1">ID</th>
          <th class="border px-2 py-1">Title</th>
          <th class="border px-2 py-1">Price</th>
          <th class="border px-2 py-1">Category</th>
          <th class="border px-2 py-1">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in products" :key="p.id" class="hover:bg-gray-50">
          <td class="border px-2 py-1">{{ p.id }}</td>
          <td class="border px-2 py-1">{{ p.title }}</td>
          <td class="border px-2 py-1">${{ p.price }}</td>
          <td class="border px-2 py-1">{{ p.category }}</td>
          <td class="border px-2 py-1">
            <div class="relative inline-block dropdown-action">
              <button
                class="px-2 py-1 rounded hover:bg-gray-100"
                @click.stop="toggleDropdown(p.id)"
              >
                ⋮
              </button>

              <div
                v-if="activeDropdown === p.id"
                class="absolute right-0 mt-1 w-32 bg-white border rounded shadow-lg z-10"
              >
                <button
                  class="block w-full px-3 py-1 text-left hover:bg-gray-100"
                  @click="openModal('detail', p)"
                >
                  View
                </button>
                <button
                  class="block w-full px-3 py-1 text-left hover:bg-gray-100"
                  @click="openModal('edit', p)"
                >
                  Edit
                </button>
                <button
                  class="block w-full px-3 py-1 text-left text-red-600 hover:bg-gray-100"
                  @click="openModal('delete', p)"
                >
                  Delete
                </button>
              </div>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal -->
    <ProductModal
      :isOpen="isModalOpen"
      :mode="modalMode"
      :title="modalTitle"
      :form="selectedProduct"
      :error="modalError"
      @close="isModalOpen = false"
      @submit="handleSubmit"
    />
  </div>
</template>
