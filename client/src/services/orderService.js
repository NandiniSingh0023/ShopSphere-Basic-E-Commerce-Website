import api from "./api";

export async function placeOrder(cartItems) {
  const products = cartItems.map((item) => ({
    productId: item._id,
    quantity: item.quantity,
  }));

  const response = await api.post("/orders", { products });
  return response.data;
}

export async function fetchMyOrders() {
  const response = await api.get("/orders/myorders");
  return response.data;
}

export async function fetchAllOrders(adminToken) {
  const response = await api.get("/orders", {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  return response.data;
}
