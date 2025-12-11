import { createSlice } from "@reduxjs/toolkit";

// --- localStorage helpers ---
const loadCart = () => {
  try {
    const data = localStorage.getItem("cart");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveCart = (items) => {
  localStorage.setItem("cart", JSON.stringify(items));
};

const initialState = {
  items: loadCart(), // грузим корзину из localStorage
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart(state, action) {
      const item = action.payload;

      // нормализуем данные
      const productId = item.id || item.productId;

      const exist = state.items.find((i) => i.productId === productId);

      if (exist) {
        exist.qty += 1;
      } else {
        state.items.push({
          productId,
          title: item.title,
          price: Number(item.price),
          discont_price: item.discont_price
            ? Number(item.discont_price)
            : null,
          image: item.image,
          qty: 1,
        });
      }

      saveCart(state.items);
    },

    removeFromCart(state, action) {
      state.items = state.items.filter(
        (i) => i.productId !== action.payload
      );
      saveCart(state.items);
    },

    changeQty(state, action) {
      const { productId, qty } = action.payload;
      const item = state.items.find(
        (i) => i.productId === productId
      );
      if (item) {
        item.qty = Math.max(1, qty);
      }
      saveCart(state.items);
    },

    clearCart(state) {
      state.items = [];
      saveCart([]);
    },
  },
});

export const { addToCart, removeFromCart, changeQty, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;