import React, { useState } from 'react';
import axios from 'axios';
import styles from '../Css/AddProduct.module.css';


const AddProduct = () => {
  const [product, setProduct] = useState({
    code: '',
    name: '',
    description: '',
    image_url: '',
    price: '',
    code_category: '',
    in_stock: true,
    location: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/addProduct', product);
      console.log(res.data);
      setMessage('Product added successfully!');
      resetForm();
    } catch (error) {
      console.error(error);
      setMessage('Failed to add product.');
    }
  };

  const resetForm = () => {
    setProduct({
      code: '',
      name: '',
      description: '',
      image_url: '',
      price: '',
      code_category: '',
      in_stock: true,
      location: '',
    });
  };

  const handleCancel = (e) => {
    e.preventDefault();
    resetForm();
    setMessage('');
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Add New Product</h2>
      {message && <p className={styles.message}>{message}</p>}
      <form onSubmit={handleSubmit} className={styles.form}>

        {/* כל שדות הטופס כמו קודם */}

        <label className={styles.label}>
          Code:
          <input
            type="text"
            name="code"
            value={product.code}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </label>

        <label className={styles.label}>
          Name:
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </label>

        <label className={styles.label}>
          Description:
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            className={styles.textarea}
            required
          />
        </label>

        <label className={styles.label}>
          Image URL:
          <input
            type="text"
            name="image_url"
            value={product.image_url}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </label>

        <label className={styles.label}>
          Price:
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </label>

        <label className={styles.label}>
          Category Code:
          <input
            type="text"
            name="code_category"
            value={product.code_category}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </label>

        <label className={styles.labelCheckbox}>
          In Stock:
          <input
            type="checkbox"
            name="in_stock"
            checked={product.in_stock}
            onChange={handleChange}
            className={styles.checkbox}
          />
        </label>

        <label className={styles.label}>
          Location:
          <input
            type="number"
            name="location"
            value={product.location}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </label>

        <div className={styles.buttonGroup}>
          <button type="submit" className={styles.button}>
            Add Product
          </button>
          <button onClick={handleCancel} className={styles.cancelButton}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
