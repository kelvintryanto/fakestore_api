<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">🛍 Products</h1>
    <div v-if="loading">Loading products...</div>
    <div v-else-if="error" class="text-red-500">Error: {{ error }}</div>
    <div v-else-if="products.length === 0">No products found.</div>

    <BaseTable
      v-else
      :headers="['ID', 'Title', 'Price', 'Category']"
      :rows="products"
      :rowKeys="['id', 'title', 'price', 'category']"
      :enable-create="true"
    >
      <template #create>
        <button
          class="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
          @click="alert('Create Product')"
        >
          + Create Product
        </button>
      </template>
    </BaseTable>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import BaseTable from "~/components/BaseTable.vue";

const products = ref([]);
const loading = ref(true);
const error = ref(null);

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
</script>
