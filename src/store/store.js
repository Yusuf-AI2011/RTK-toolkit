import { configureStore } from "@reduxjs/toolkit";
import ProductsSlice from "../features/ProductsReducer";

export const store = configureStore({
  reducer: {
    products: ProductsSlice,
  },
});
