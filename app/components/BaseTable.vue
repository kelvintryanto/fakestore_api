<script setup>
defineProps({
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
</script>

<template>
  <div class="space-y-2">
    <!-- Slot untuk tombol Create, hanya jika enableCreate -->
    <div v-if="enableCreate" class="flex justify-end">
      <slot name="create"></slot>
    </div>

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
          <th v-if="enableActions" class="border px-2 py-1">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, index) in rows" :key="index" class="hover:bg-gray-50">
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
