export const useCart = () => {
  const carts = ref([]);
  const cart = ref(null);
  const loading = ref(false);
  const error = ref(null);

  const userId = useCookie("userId");

  async function fetchCartByUser() {
    if (!userId.value) return;
    loading.value = true;
    try {
      const res = await fetch(`https://fakestoreapi.com/carts/user/${userId.value}`);
      if (!res.ok) throw new Error("Failed to fetch cart");
      carts.value = await res.json();
      cart.value = carts.value[carts.value.length - 1] || null; // ambil cart terakhir user
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  async function createCart(products) {
    try {
      const res = await fetch("https://fakestoreapi.com/carts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: userId.value,
          date: new Date().toISOString(),
          products,
        }),
      });
      return await res.json();
    } catch (err) {
      throw new Error(err.message);
    }
  }

  async function updateCart(cartId, products) {
    try {
      const res = await fetch(`https://fakestoreapi.com/carts/${cartId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: userId.value,
          date: new Date().toISOString(),
          products,
        }),
      });
      return await res.json();
    } catch (err) {
      throw new Error(err.message);
    }
  }

  async function deleteCart(cartId) {
    try {
      const res = await fetch(`https://fakestoreapi.com/carts/${cartId}`, {
        method: "DELETE",
      });
      return await res.json();
    } catch (err) {
      throw new Error(err.message);
    }
  }

  return {
    carts,
    cart,
    loading,
    error,
    fetchCartByUser,
    createCart,
    updateCart,
    deleteCart,
  };
};
