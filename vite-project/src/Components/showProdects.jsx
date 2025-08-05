import React, { useState, useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { deleteProduct } from "../Store/featuers/product/productSlice"; // עדכן נתיב לפי הצורך
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import "../Css/showProdects.css";
import Navbar from "./Navbar";

const ShowProdects = () => {
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const isAdmin = useSelector((state) => state.user.isAdmin);

    const queryParams = new URLSearchParams(location.search);
    const category = queryParams.get("category");

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await axios.get("http://localhost:3000/getCategories");
                setCategories(response.data);
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };

        fetchCategories();
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get(`http://localhost:3000/products?category=${category}`);
                setProducts(response.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching products:", error);
                setLoading(false);
            }
        };

        if (category) {
            fetchProducts();
        }
    }, [category]);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            dispatch(deleteProduct(id));
            // ריענון מקומי אחרי מחיקה
            setProducts((prev) => prev.filter((p) => p._id !== id));
        }
    };

    if (loading) return <p>Loading...</p>;

    const categoryName =
        categories.find((cat) => cat.categoryCode === category)?.categoryName || "Unknown Category";

    return (
        <div className="product-container">
            <Navbar />
            <h2 className="category-title">{categoryName}</h2>
            <div className="product-grid">
                {products.length > 0 ? (
                    products.map((product) => (
                        <div key={product._id} className="product-card">
                            <Link to={`/product/${product._id}`}>
                                <img
                                    src={product.image_url}
                                    alt={product.name}
                                    className="product-image"
                                />
                            </Link>
                            <div className="product-details">
                                <h3 className="product-name">{product.name}</h3>
                            </div>


                            {isAdmin ? (
                                <div className="admin-actions">
                                    <button
                                        className="edit-btn"
                                        onClick={() => navigate(`/edit-product/${product._id}`)}
                                    >
                                        Update
                                    </button>
                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(product._id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            ) : (
                            <>
                                <p className="product-price">Price: ${product.price}</p>

                                <Link
                                    to={`/product/${product._id}`}
                                    className="add-to-cart-icon"
                                    title="View Details"
                                >
                                    <div className="icon-wrapper">
                                        <AddShoppingCartIcon className="cart-icon" />
                                    </div>
                                </Link>
                                </>
                            )}

                        </div>
                    ))
                ) : (
                    <p>No products found for this category.</p>
                )}
            </div>
        </div>
    );
};

export default ShowProdects;
