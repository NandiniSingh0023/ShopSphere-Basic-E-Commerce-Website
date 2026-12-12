import api from "./api";

export async function fetchProducts() {
  const response = await api.get("/products");
  return response.data;
}

export async function fetchProductById(id) {
  const response = await api.get(`/products/${id}`);
  return response.data;
}

export async function createProduct(productData, adminToken) {
  const response = await api.post("/products", productData, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  return response.data;
}

export async function updateProduct(id, productData, adminToken) {
  const response = await api.put(`/products/${id}`, productData, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  return response.data;
}

export async function deleteProduct(id, adminToken) {
  const response = await api.delete(`/products/${id}`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  return response.data;
}
