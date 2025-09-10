<script setup>
import { ref, onMounted } from "vue";
import BaseTable from "~/components/BaseTable.vue";
import ProductModal from "~/components/ProductModal.vue";
import { useCookie } from "#app"; // untuk akses cookies
import { useNextId } from "~/composables/useNextId"; // tetap pakai helper ID

const products = ref([]);
const loading = ref(true);
const error = ref(null);

const selectedProduct = ref(null);
const showModal = ref(false);
const modalType = ref(""); // view, create, edit, delete

// Cart (per user login)
const cart = ref([]);

// Ambil userId dari cookies
const userId = useCookie("userId");

// Fetch Products
async function fetchProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    if (!res.ok) throw new Error("Failed to fetch products");
    products.value = await res.json();
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

onMounted(fetchProducts);

function openModal(type, product = null) {
  modalType.value = type;
  selectedProduct.value = product ? { ...product } : null;
  showModal.value = true;
}

function closeModal() {
  showModal.value = false;
  selectedProduct.value = null;
}

// ----- CRUD lokal -----
// Create
function handleCreate(newProduct) {
  newProduct.id = useNextId(products.value);
  products.value.push(newProduct);
  closeModal();
}

// Edit
function handleEdit(updatedProduct) {
  const index = products.value.findIndex((p) => p.id === updatedProduct.id);
  if (index !== -1) {
    products.value[index] = updatedProduct;
  }
  closeModal();
}

// Delete
function handleDelete(productId) {
  products.value = products.value.filter((p) => p.id !== productId);
  closeModal();
}

// Add to Cart (hanya untuk user login)
function addToCart(product) {
  if (!userId.value) {
    alert("Anda harus login terlebih dahulu!");
    return;
  }

  // Cart item dengan userId
  const item = {
    ...product,
    cartId: useNextId(cart.value), // id unik untuk cart
    userId: userId.value,
  };

  cart.value.push(item);
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">🛍️ Products</h1>

    <div v-if="loading">Loading products...</div>
    <div v-else-if="error" class="text-red-500">Error: {{ error }}</div>
    <div v-else-if="products.length === 0">No products found.</div>

    <BaseTable
      v-else
      :headers="['ID', 'Title', 'Price', 'Category']"
      :rows="products"
      :rowKeys="['id', 'title', 'price', 'category']"
      :enable-actions="true"
      :enable-create="true"
    >
      <!-- Create -->
      <template #create>
        <button
          class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
          @click="openModal('create')"
        >
          + Create Product
        </button>
      </template>

      <!-- Actions -->
      <template #actions="{ row }">
        <div class="flex gap-2">
          <button
            class="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
            @click="openModal('view', row)"
          >
            View
          </button>
          <button
            class="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
            @click="openModal('edit', row)"
          >
            Edit
          </button>
          <button
            class="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            @click="openModal('delete', row)"
          >
            Delete
          </button>
          <button
            class="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
            @click="addToCart(row)"
          >
            🛒
          </button>
        </div>
      </template>
    </BaseTable>

    <!-- Modal -->
    <ProductModal
      v-if="showModal"
      :type="modalType"
      :product="selectedProduct"
      @close="closeModal"
      @create="handleCreate"
      @edit="handleEdit"
      @delete="handleDelete"
    />
  </div>
</template>
