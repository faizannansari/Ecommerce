import { createSlice } from "@reduxjs/toolkit";

const normalizeCartItem = (item) => {
  const id = item?._id ?? item?.productid ?? item?.id;
  const quantity = Number(item?.qty ?? item?.quantity ?? 1);

  return {
    ...item,
    _id: id,
    productid: id,
    qty: Number.isFinite(quantity) && quantity > 0 ? quantity : 1,
  };
};

const initialState = {
  cartItems: localStorage.getItem("cartItems")
    ? JSON.parse(localStorage.getItem("cartItems")).map(normalizeCartItem)
    : [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = normalizeCartItem(action.payload);
      const itemId = item._id;
      const existingItem = state.cartItems.find((x) => (x._id ?? x.productid ?? x.id) === itemId);

      if (existingItem) {
        state.cartItems = state.cartItems.map((x) => {
          const currentId = x._id ?? x.productid ?? x.id;
          if (currentId !== itemId) return x;

          return {
            ...x,
            ...item,
            qty: item.qty,
          };
        });
      } else {
        state.cartItems = [...state.cartItems, item];
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
    removeFromCart: (state, action) => {
      const itemId = typeof action.payload === "string"
        ? action.payload
        : action.payload?._id ?? action.payload?.productid ?? action.payload?.id;

      state.cartItems = state.cartItems.filter(
        (x) => (x._id ?? x.productid ?? x.id) !== itemId,
      );
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
    clearCart: (state) => {
      state.cartItems = [];
      localStorage.removeItem("cartItems");
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
