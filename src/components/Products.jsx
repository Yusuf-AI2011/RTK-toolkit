import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteProducts, getProducts } from "../features/ProductsReducer";
import Post from "../CRUD/Post";
import Edit from "../CRUD/Edit";

const Products = () => {
  const [post, setPost] = useState({
    click: false,
  });
  const [edit, setEdit] = useState({
    id: null,
    click: false,
  });
  const { data, load, error } = useSelector((state) => state.products);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProducts());
  }, []);

  return (
    <div>
      {post.click ? <Post post={post} setPost={setPost} /> : null}
      {edit.click ? <Edit edit={edit} setEdit={setEdit} /> : null}
      <button
        className="w-[80px] border-2 rounded-[6px] py-[]3px"
        onClick={() => {
          setPost({
            click: !post.click,
          });
        }}
      >
        Create +
      </button>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map(({ id, title, category, price }) => (
            <tr key={id}>
              <td>{id}</td>
              <td>{title}</td>
              <td>{category}</td>
              <td>{price}</td>
              <td className="flex justify-center items-center gap-[10px]">
                <button
                  className="w-[70px] border-2 rounded-[6px]"
                  onClick={() => {
                    setEdit({
                      id: id,
                      click: true,
                    });
                  }}
                >
                  Edit
                </button>
                <button
                  className="w-[70px] border-2 rounded-[6px]"
                  onClick={() => {
                    dispatch(deleteProducts(id));
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Products;
