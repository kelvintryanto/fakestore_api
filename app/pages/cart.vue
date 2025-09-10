<script setup lang="ts">
import { ref, onMounted } from "vue";
import CartModal from "~/components/CartModal.vue";
import { useCart } from "@/composables/useCart";

const { carts, cart, fetchCartByUser, loading, error } = useCart();

const showModal = ref(false);

function openCart(selectedCart: any) {
  cart.value = selectedCart; // set cart aktif
  showModal.value = true;
}

function closeModal() {
  showModal.value = false;
  cart.value = null;
}

onMounted(fetchCartByUser);
</script>

<template>
  <div class="p-4">
    <h2 class="text-xl font-bold mb-4">Your Carts</h2>

    <div v-if="loading">Loading carts...</div>
    <div v-else-if="error" class="text-red-500">{{ error }}</div>
    <div v-else-if="carts.length === 0">
      <p class="text-gray-500">No carts found for this user.</p>
    </div>

    <div v-else class="grid gap-4">
      <div v-for="c in carts" :key="c.id" class="border rounded-lg p-4 shadow">
        <div class="flex justify-between items-center">
          <div>
            <p class="font-semibold">Cart ID: {{ c.id }}</p>
            <p class="text-sm text-gray-500">
              Date: {{ new Date(c.date).toLocaleDateString() }}
            </p>
            <p class="text-sm">Total Products: {{ c.products.length }}</p>
          </div>
          <button
            @click="openCart(c)"
            class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
          >
            View
          </button>
        </div>
      </div>
    </div>

    <CartModal v-if="showModal && cart" :cart="cart" @close="closeModal" />
  </div>
</template>
