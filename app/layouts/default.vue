<script setup>
import { useCookie } from "#app";

function handleLogout() {
  const userId = useCookie("userId");
  const authToken = useCookie("authToken");

  userId.value = null;
  authToken.value = null;

  // redirect ke halaman login (atau dashboard kosong)
  window.location.href = "/login";
}
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <!-- Header -->
    <header class="bg-blue-600 text-white p-4">
      <h1 class="text-lg font-bold">Fakestore Dashboard</h1>
    </header>

    <!-- Main dengan Sidebar + Konten -->
    <div class="flex flex-1">
      <!-- Sidebar -->
      <aside class="w-64 bg-gray-100 p-4 flex flex-col justify-between">
        <div class="flex-1">
          <nav class="space-y-2">
            <NuxtLink to="/" class="block px-2 py-2 rounded hover:bg-blue-100"
              >🏠 Dashboard</NuxtLink
            >
            <NuxtLink
              to="/users"
              class="block px-2 py-2 rounded hover:bg-blue-100"
              >👤 Users</NuxtLink
            >
            <NuxtLink
              to="/products"
              class="block px-2 py-2 rounded hover:bg-blue-100"
              >📦 Products</NuxtLink
            >
            <NuxtLink
              to="/cart"
              class="block px-2 py-2 rounded hover:bg-blue-100"
              >🛒 Cart</NuxtLink
            >
          </nav>
        </div>

        <!-- Tombol Logout di bawah -->
        <div class="mt-6 border-t pt-4">
          <button
            @click="handleLogout"
            class="w-full text-left px-2 py-2 rounded hover:bg-red-100"
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      <!-- Halaman Konten -->
      <main class="flex-1 p-6">
        <NuxtPage />
      </main>
    </div>

    <!-- Footer -->
    <footer class="bg-gray-200 p-4 text-center">
      <p class="text-sm">&copy; 2025 Fakestore</p>
    </footer>
  </div>
</template>
