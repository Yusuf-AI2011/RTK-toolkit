import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editProducts } from "../features/ProductsReducer";

const Edit = ({ edit, setEdit }) => {
  const data = useSelector((state) => state.products)?.data;
  const dispatch = useDispatch();
  const [productsData, setProductsData] = useState({
    id: edit.id,
    title: data[edit.id - 1].title,
    category: data[edit.id - 1].category,
    price: data[edit.id - 1].price,
  });

  function HandleChange(e) {
    setProductsData({
      ...productsData,
      [e.target.name]: e.target.value,
    });
  }

  function ChangeMethod(e) {
    e.preventDefault();
    dispatch(editProducts({ id: edit.id, data: productsData }));
  }

  console.log(productsData);

  // m

  return (
    <div>
      <form onSubmit={ChangeMethod}>
        <input
          onChange={HandleChange}
          value={productsData.id}
          name="id"
          placeholder="id"
          type="text"
        />
        <input
          onChange={HandleChange}
          value={productsData.title}
          name="title"
          placeholder="title"
          type="text"
        />
        <input
          onChange={HandleChange}
          value={productsData.category}
          name="category"
          placeholder="category"
          type="text"
        />
        <input
          onChange={HandleChange}
          value={productsData.price}
          name="price"
          placeholder="price"
          type="text"
        />
        <div>
          <button type="submit ">Change</button>
          <button
            onClick={() => {
              setEdit({
                click: false,
              });
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default Edit;
