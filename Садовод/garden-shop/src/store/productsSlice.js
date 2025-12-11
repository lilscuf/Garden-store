import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Загрузка всех продуктов
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const res = await fetch("http://localhost:3333/products/all");
    return await res.json();
  }
);

// Загрузка одного продукта
export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (id) => {
    const res = await fetch(`http://localhost:3333/products/${id}`);
    return await res.json();
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    filtered: [],
    selectedProduct: null,
    status: "idle",
  },

  reducers: {
    applyFilters(state, action) {
      const { sort, from, to, onlyDiscount } = action.payload || {};

      const min = from ? Number(from) : null;
      const max = to ? Number(to) : null;

      let list = [...state.products];

      // Цена
      list = list.filter((p) => {
        const price = p.discont_price || p.price;
        if (min !== null && price < min) return false;
        if (max !== null && price > max) return false;
        return true;
      });

      // Только скидки
      if (onlyDiscount) {
        list = list.filter((p) => p.discont_price !== null);
      }

      // Сортировка
      if (sort === "asc") {
        list.sort((a, b) => {
          const pa = a.discont_price || a.price;
          const pb = b.discont_price || b.price;
          return pa - pb;
        });
      }

      if (sort === "desc") {
        list.sort((a, b) => {
          const pa = a.discont_price || a.price;
          const pb = b.discont_price || b.price;
          return pb - pa;
        });
      }

      state.filtered = list;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.products = action.payload;
        state.filtered = action.payload;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        let data = action.payload;

        if (Array.isArray(data)) data = data[0];
        if (data?.dataValues) data = data.dataValues;

        state.selectedProduct = data;
      });
  },
});

export const { applyFilters } = productsSlice.actions;
export default productsSlice.reducer;