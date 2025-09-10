<script setup lang="ts">
import { defineProps, defineEmits } from "vue";
import { useCart } from "@/composables/useCart";

const props = defineProps<{
  cart: any;
}>();

const emit = defineEmits(["close"]);

const { deleteCart } = useCart();

async function handleDelete() {
  if (!confirm("Are you sure you want to delete this cart?")) return;
  await deleteCart(props.cart.id);
  emit("close"); // close modal after delete
}
</script>

<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
  >
    <div class="bg-white rounded-lg p-6 w-[500px] shadow-xl">
      <h3 class="text-lg font-bold mb-4">Cart Detail - ID {{ cart.id }}</h3>
      <p class="text-sm text-gray-600 mb-2">
        Date: {{ new Date(cart.date).toLocaleDateString() }}
      </p>
      <p class="text-sm text-gray-600 mb-4">User ID: {{ cart.userId }}</p>

      <div v-if="cart.products.length === 0">
        <p class="text-gray-500">This cart is empty.</p>
      </div>
      <div v-else>
        <table class="w-full text-left border">
          <thead class="bg-gray-100">
            <tr>
              <th class="p-2 border">Product ID</th>
              <th class="p-2 border">Quantity</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in cart.products" :key="p.productId">
              <td class="p-2 border">{{ p.productId }}</td>
              <td class="p-2 border">{{ p.quantity }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="flex justify-end mt-6 space-x-2">
        <button
          @click="handleDelete"
          class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
          Delete
        </button>
        <button
          @click="emit('close')"
          class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  </div>
</template>
