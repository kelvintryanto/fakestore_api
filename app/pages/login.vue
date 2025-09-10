<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const username = ref("");
const password = ref("");
const errorMessage = ref("");

definePageMeta({
  layout: false,
});

const authToken = useCookie("authToken");
const userId = useCookie("userId");

const loginUser = async () => {
  try {
    const response = await fetch("https://fakestoreapi.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: username.value,
        password: password.value,
      }),
    });

    if (response.ok === true) {
      const data = await response.json();
      // Simpan token di cookie, expired 1 jam
      authToken.value = data.token;
      authToken.options = { maxAge: 60 * 60 };

      userId.value = decodeUserId(data.token);
      userId.options = { maxAge: 60 * 60 };

      router.push("/");
    } else {
      errorMessage.value = "Invalid Credentials";
    }
  } catch (err) {
    console.error(err);
    errorMessage.value = "Login Error";
  }
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="w-full max-w-sm bg-white p-6 rounded shadow">
      <h1 class="text-2xl font-bold mb-4 text-center">Login</h1>
      <p v-if="errorMessage" class="text-red-500 mb-2 text-center">
        {{ errorMessage }}
      </p>
      <form @submit.prevent="loginUser">
        <input
          type="text"
          placeholder="Username"
          class="w-full border rounded px-3 py-2 mb-3"
          id="username"
          v-model="username"
          required
        />
        <input
          type="password"
          placeholder="Password"
          class="w-full border rounded px-3 py-2 mb-3"
          id="password"
          v-model="password"
          required
        />
        <button
          type="submit"
          class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </div>
  </div>
</template>
