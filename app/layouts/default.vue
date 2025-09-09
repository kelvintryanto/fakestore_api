<template>
  <div class="flex flex-col min-h-screen">
    <!-- Header -->
    <header class="bg-blue-600 text-white p-4">
      <h1 class="text-lg font-bold">Fakestore Dashboard</h1>
    </header>

    <!-- Main dengan Sidebar + Konten -->
    <div class="flex flex-1">
      <!-- Sidebar -->
      <aside class="w-64 bg-gray-100 p-4">
        <nav class="space-y-2">
          <NuxtLink to="/" class="block px-2 py-2 rounded hover:bg-blue-50"
            >🏠 Dashboard</NuxtLink
          >
          <NuxtLink to="/users" class="block px-2 py-2 rounded hover:bg-blue-50"
            >👤 Users</NuxtLink
          >
          <NuxtLink
            to="/products"
            class="block px-2 py-2 rounded hover:bg-blue-50"
            >📦 Products</NuxtLink
          >
          <NuxtLink to="/cart" class="block px-2 py-2 rounded hover:bg-blue-50"
            >🛒 Cart</NuxtLink
          >
        </nav>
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
