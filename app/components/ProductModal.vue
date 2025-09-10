<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  type: String, // view, create, edit, delete
  product: Object,
});
const emit = defineEmits(["close", "create", "edit", "delete"]);

const localProduct = ref({
  id: null,
  title: "",
  price: "",
  description: "",
  category: "",
  image: "",
});

watch(
  () => props.product,
  (newVal) => {
    if (props.type === "edit" && newVal) {
      localProduct.value = { ...newVal };
    } else if (props.type === "create") {
      localProduct.value = {
        id: useNextId(props.product),
        title: "",
        price: "",
        description: "",
        category: "",
        image: "",
      };
    }
  },
  { deep: true }
);

function handleSubmit() {
  if (
    !localProduct.value.title ||
    !localProduct.value.price ||
    !localProduct.value.description ||
    !localProduct.value.category ||
    !localProduct.value.image
  ) {
    alert("All fields are required!");
    return;
  }

  if (props.type === "create") emit("create", { ...localProduct.value });
  if (props.type === "edit") emit("edit", { ...localProduct.value });
}
</script>

<template>
  <div
    class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
  >
    <div class="bg-white p-6 rounded shadow-lg w-96 relative">
      <!-- Close -->
      <button
        class="absolute top-2 right-2 text-gray-500 hover:text-black"
        @click="emit('close')"
      >
        ✖
      </button>

      <!-- View -->
      <template v-if="type === 'view' && product">
        <h3 class="text-xl font-bold mb-4">View Product</h3>
        <p><strong>ID:</strong> {{ product.id }}</p>
        <p><strong>Title:</strong> {{ product.title }}</p>
        <p><strong>Price:</strong> ${{ product.price }}</p>
        <p><strong>Description:</strong> {{ product.description }}</p>
        <p><strong>Category:</strong> {{ product.category }}</p>
        <div class="mt-2">
          <img
            :src="product.image"
            alt="Product Image"
            class="w-40 h-40 object-contain border"
          />
        </div>
      </template>

      <!-- Create / Edit -->
      <template v-else-if="type === 'create' || type === 'edit'">
        <h3 class="text-xl font-bold mb-4">
          {{ type === "create" ? "Create Product" : "Edit Product" }}
        </h3>

        <div class="mb-2">
          <label class="block text-sm font-semibold">Title</label>
          <input
            v-model="localProduct.title"
            placeholder="Product Title"
            class="border px-2 py-1 w-full"
          />
        </div>
        <div class="mb-2">
          <label class="block text-sm font-semibold">Price</label>
          <input
            v-model="localProduct.price"
            type="number"
            step="0.01"
            placeholder="Product Price"
            class="border px-2 py-1 w-full"
          />
        </div>
        <div class="mb-2">
          <label class="block text-sm font-semibold">Description</label>
          <textarea
            v-model="localProduct.description"
            placeholder="Product Description"
            class="border px-2 py-1 w-full"
          />
        </div>
        <div class="mb-2">
          <label class="block text-sm font-semibold">Category</label>
          <input
            v-model="localProduct.category"
            placeholder="Product Category"
            class="border px-2 py-1 w-full"
          />
        </div>
        <div class="mb-2">
          <label class="block text-sm font-semibold">Image URL</label>
          <input
            v-model="localProduct.image"
            placeholder="Product Image URL"
            class="border px-2 py-1 w-full"
          />
        </div>

        <!-- Preview -->
        <div v-if="localProduct.image" class="mt-2">
          <img
            :src="localProduct.image"
            alt="Preview"
            class="w-40 h-40 object-contain border"
          />
        </div>

        <div class="flex gap-2 justify-end mt-4">
          <button
            class="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
            @click="handleSubmit"
          >
            {{ type === "create" ? "Create" : "Save" }}
          </button>
          <button
            class="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
            @click="emit('close')"
          >
            Cancel
          </button>
        </div>
      </template>

      <!-- Delete -->
      <template v-else-if="type === 'delete' && product">
        <h3 class="text-xl font-bold mb-4 text-red-600">Delete Product</h3>
        <p>
          Are you sure you want to delete <b>{{ product.title }}</b
          >?
        </p>
        <div class="flex gap-2 justify-end mt-4">
          <button
            class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            @click="emit('delete', product.id)"
          >
            Delete
          </button>
          <button
            class="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
            @click="emit('close')"
          >
            Cancel
          </button>
        </div>
      </template>
    </div>
  </div>
</template>
