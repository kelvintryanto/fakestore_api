<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
  >
    <div class="bg-white p-6 rounded-xl shadow-xl w-96">
      <h2 class="text-xl font-bold mb-4">{{ title }}</h2>

      <!-- Content -->
      <div v-if="mode === 'delete'">
        <p>
          Apakah Anda yakin ingin menghapus user
          <b>{{ form.username }}</b
          >?
        </p>
      </div>

      <div v-else-if="mode === 'detail'">
        <p><b>ID:</b> {{ form.id }}</p>
        <p><b>Username:</b> {{ form.username }}</p>
        <p><b>Email:</b> {{ form.email }}</p>
        <p><b>Nama:</b> {{ form.name?.firstname }}</p>
        <p><b>Kota:</b> {{ form.address?.city }}</p>
      </div>

      <div v-else>
        <input
          v-model="form.username"
          placeholder="Username"
          class="border px-2 py-1 w-full mb-2"
        />
        <input
          v-model="form.email"
          type="email"
          placeholder="Email"
          class="border px-2 py-1 w-full mb-2"
        />
        <input
          v-model="form.password"
          type="password"
          placeholder="Password"
          class="border px-2 py-1 w-full mb-2"
        />
        <input
          v-model="form.name.firstname"
          placeholder="Name"
          class="border px-2 py-1 w-full mb-2"
        />
        <input
          v-model="form.address.city"
          placeholder="City"
          class="border px-2 py-1 w-full mb-2"
        />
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
