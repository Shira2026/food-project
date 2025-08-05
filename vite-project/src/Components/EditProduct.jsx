import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateProduct, fetchProducts } from "../Store/featuers/product/productSlice";
import styles from "../Css/EditProduct.module.css"; // ⬅️ ייבוא הקובץ

const EditProduct = () => {
    const { productId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const product = useSelector((state) =>
        state.products.items.find((p) => p._id === productId)
    );

    useEffect(() => {
        if (!product) {
            dispatch(fetchProducts());
        }
    }, [product, dispatch]);

    const [formData, setFormData] = useState({
        code: "",
        name: "",
        description: "",
        image_url: "",
        price: "",
        code_category: "",
        in_stock: "",
        location: ""
    });

    useEffect(() => {
        if (product) {
            setFormData({
                code: product.code,
                name: product.name,
                description: product.description,
                image_url: product.image_url,
                price: product.price,
                code_category: product.code_category,
                in_stock: product.in_stock,
                location: product.location
            });
        }
    }, [product]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const updatedProduct = { ...formData, _id: productId };

        dispatch(updateProduct(updatedProduct))
            .unwrap()
            .then(() => {
                alert("Product updated successfully!");
                navigate(-1);
            })
            .catch((err) => {
                console.error("Error updating product:", err);
                alert("Update failed");
            });
    };

    if (!product) return <p>Product not found</p>;

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Edit Product</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
                <label className={styles.label}>
                    Code:
                    <input
                        type="text"
                        name="code"
                        value={formData.code}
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
                        value={formData.name}
                        onChange={handleChange}
                        className={styles.input}
                        required
                    />
                </label>

                <label className={styles.label}>
                    Description:
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className={styles.textarea}
                        rows={4}
                    />
                </label>

                <label className={styles.label}>
                    Image URL:
                    <input
                        type="text"
                        name="image_url"
                        value={formData.image_url}
                        onChange={handleChange}
                        className={styles.input}
                    />
                </label>

                <label className={styles.label}>
                    Price:
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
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
                        value={formData.code_category}
                        onChange={handleChange}
                        className={styles.input}
                        required
                    />
                </label>

                <label className={styles.label}>
                    In Stock:
                    <input
                        type="text"
                        name="in_stock"
                        value={formData.in_stock}
                        onChange={handleChange}
                        className={styles.input}
                        required
                    />
                </label>

                <label className={styles.label}>
                    Location:
                    <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className={styles.input}
                    />
                </label>

                <button type="submit" className={styles.button}>
                    Update Product
                </button>
            </form>
        </div>
    );
};

export default EditProduct;
