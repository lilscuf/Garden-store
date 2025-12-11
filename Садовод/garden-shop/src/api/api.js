const BASE_URL = "http://localhost:3333";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API ${res.status} ${text}`);
  }

  return res.json();
}

export const api = {
  // Все товары
  getAllProducts() {
    return request("/products/all");
  },

  // Один товар
  getProductById(id) {
    return request(`/products/${id}`);
  },

  // Все категории
  getAllCategories() {
    return request("/categories/all");
  },

  // Товары категории
  getProductsByCategory(categoryId) {
    return request(`/products/category/${categoryId}`);
  },
};