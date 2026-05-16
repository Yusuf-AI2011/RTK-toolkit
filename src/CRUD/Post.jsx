import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { postProducts } from "../features/ProductsReducer";

const Post = ({ post, setPost }) => {
  const [productsData, setProductsData] = useState({
    id: 0,
    title: "",
    category: "",
    price: 0,
  });
  const dispatch = useDispatch();

  function HandleChange(e) {
    setProductsData({
      ...productsData,
      [e.target.name]: e.target.value,
    });
  }
  function CreateMethod(e) {
    e.preventDefault();
    dispatch(postProducts(productsData));
  }

  return (
    <div>
      <form onSubmit={CreateMethod}>
        <input
          onChange={HandleChange}
          value={productsData.id}
          name="id"
          placeholder="ID"
          type="number"
        />
        <input
          onChange={HandleChange}
          value={productsData.title}
          name="title"
          placeholder="Title"
          type="text"
        />
        <input
          onChange={HandleChange}
          value={productsData.category}
          name="category"
          placeholder="Category"
          type="text"
        />
        <input
          onChange={HandleChange}
          value={productsData.price}
          name="price"
          placeholder="Price"
          type="number"
        />
        <div>
          <button type="submit">Create</button>
          <button
            onClick={() => {
              setPost({
                click: false,
              });
            }}
          >
            Back
          </button>
        </div>
      </form>
    </div>
  );
};

export default Post;
