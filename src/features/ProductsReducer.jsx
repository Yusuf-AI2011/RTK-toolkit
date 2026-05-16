import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getProducts = createAsyncThunk("get/getProducts", async () => {
  const request = await axios.get(`http://localhost:3000/products`);
  return request?.data;
});

export const postProducts = createAsyncThunk(
  "post/postProducts",
  async (data) => {
    return await axios.post(`http://localhost:3000/products`, data);
  },
);

export const deleteProducts = createAsyncThunk(
  "delete/deleteProducts",
  async (id) => {
    axios.delete(`http://localhost:3000/products/${id}`);
  },
);

export const editProducts = createAsyncThunk(
  "edit/editProducts",
  async ({id, data}) => {
    console.log(id);
    console.log(data);

    const request = await axios.put(
      `http://localhost:3000/products/${id}`,
      data,
    );
    return request;
  },
);

const initialState = {
  data: [],
  load: null,
  error: null,
};

const ProductsSlice = createSlice({
  name: "products",

  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(getProducts.pending, (state) => {
      state.load = true;
      state.error = null;
    });
    builder.addCase(getProducts.fulfilled, (state, action) => {
      state.load = null;
      state.error = null;
      state.data = action.payload;
    });
    builder.addCase(getProducts.rejected, (state, action) => {
      state.load = null;
      state.error = action.error.message;
    });
  },
});

export default ProductsSlice.reducer;
