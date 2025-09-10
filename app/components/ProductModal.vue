<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
  >
    <div
      class="bg-white p-6 rounded-xl shadow-xl w-[28rem] max-h-[90vh] overflow-y-auto"
    >
      <h2 class="text-xl font-bold mb-4">{{ title }}</h2>

      <!-- Detail -->
      <div v-if="mode === 'detail'">
        <img
          :src="form.image"
          alt="product image"
          class="w-32 h-32 object-contain mb-2 mx-auto"
        />
        <p><b>ID:</b> {{ form.id }}</p>
        <p><b>Title:</b> {{ form.title }}</p>
        <p><b>Price:</b> ${{ form.price }}</p>
        <p><b>Category:</b> {{ form.category }}</p>
        <p><b>Description:</b> {{ form.description }}</p>
      </div>

      <!-- Delete -->
      <div v-else-if="mode === 'delete'">
        <p>
          Apakah Anda yakin ingin menghapus product
          <b>{{ form.title }}</b
          >?
        </p>
      </div>

      <!-- Create / Edit -->
      <div v-else>
        <input
          v-model="form.title"
          placeholder="Title"
          class="border px-2 py-1 w-full mb-2"
        />
        <input
          v-model.number="form.price"
          type="number"
          step="0.01"
          placeholder="Price"
          class="border px-2 py-1 w-full mb-2"
        />
        <input
          v-model="form.category"
          placeholder="Category"
          class="border px-2 py-1 w-full mb-2"
        />
        <input
          v-model="form.image"
          placeholder="Image URL"
          class="border px-2 py-1 w-full mb-2"
        />
        <textarea
          v-model="form.description"
          placeholder="Description"
          rows="3"
          class="border px-2 py-1 w-full mb-2"
        ></textarea>
      </div>

      <p v-if="error" class="text-red-500 mt-2">{{ error }}</p>

      <!-- Buttons -->
      <div class="flex justify-end gap-2 mt-4">
        <button
          v-if="mode !== 'detail'"
          @click="emit('close')"
          class="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
        >
          Cancel
        </button>

        <button
          v-if="mode === 'create'"
          @click="emit('submit', form)"
          class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        >
          Create
        </button>

        <button
          v-if="mode === 'edit'"
          @click="emit('submit', form)"
          class="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
        >
          Update
        </button>

        <button
          v-if="mode === 'detail'"
          @click="emit('close')"
          class="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
        >
          Close
        </button>

        <button
          v-if="mode === 'delete'"
          @click="emit('submit', form)"
          class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  isOpen: Boolean,
  mode: String, // 'create' | 'edit' | 'detail' | 'delete'
  form: Object,
  title: String,
  error: String,
});

const emit = defineEmits(["close", "submit"]);
</script>
