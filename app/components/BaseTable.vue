<script setup>
import { ref, computed } from "vue";

const props = defineProps({
  headers: {
    type: Array,
    required: true,
  },
  rows: {
    type: Array,
    required: true,
  },
  rowKeys: {
    type: Array,
    required: true,
  },
  enableActions: {
    type: Boolean,
    default: false,
  },
  enableCreate: {
    type: Boolean,
    default: false,
  },
});

const searchQuery = ref("");

// Filter rows berdasarkan search
const filteredRows = computed(() => {
  if (!searchQuery.value) return props.rows;
  return props.rows.filter((row) =>
    props.rowKeys.some((key) => {
      const value = key.includes(".")
        ? key.split(".").reduce((o, k) => o?.[k], row)
        : row[key];
      return String(value)
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase());
    })
  );
});
</script>

<template>
  <div class="space-y-2">
    <!-- Bagian atas: Create + Search -->
    <div class="flex justify-between items-center">
      <!-- Slot untuk tombol Create -->
      <div v-if="enableCreate">
        <slot name="create"></slot>
      </div>

      <!-- Kotak Search -->
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search..."
        class="border px-2 py-1 rounded w-64"
      />
    </div>

    <!-- Table -->
    <table class="w-full border border-gray-300">
      <thead class="bg-gray-100">
        <tr>
          <th
            v-for="header in headers"
            :key="header"
            class="border px-2 py-1 text-left"
          >
            {{ header }}
          </th>
          <th v-if="enableActions" class="border px-2 py-1"></th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, index) in filteredRows"
          :key="index"
          class="hover:bg-gray-50"
        >
          <td v-for="key in rowKeys" :key="key" class="border px-2 py-1">
            {{
              key.includes(".")
                ? key.split(".").reduce((o, k) => o?.[k], row)
                : row[key]
            }}
          </td>
          <td v-if="enableActions" class="border px-2 py-1">
            <slot name="actions" :row="row"></slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
