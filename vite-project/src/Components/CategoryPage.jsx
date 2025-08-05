import React, { useEffect, useState } from 'react';
import { useLocation, Link } from "react-router-dom";
import axios from 'axios';
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import "../Css/showProdects.css";
import Navbar from './Navbar';

export default function ProductsPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const openModal = (product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedProduct(null);
    };
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const location1 = useLocation();



    // פענוח הפרמטר מה-URL
    const queryParams = new URLSearchParams(location1.search);
    const location = queryParams.get("location");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                let response = await axios.get(`http://localhost:3000/by-location?location=${location}`)
                setProducts(response.data);
                setLoading(false); // שינוי סטטוס טעינה אחרי קבלת המידע
            } catch (error) {
                console.error("Error fetching products:", error);
                setLoading(false); // עצירה של טעינת מידע במקרה של שגיאה
            }
        };

        if (location) {
            fetchProducts();
        }
    }, [location]);

    if (loading) {
        return <p>Loading...</p>;
    }


    return (
        <div className="product-container">
            {<Navbar></Navbar>}
            <h2
                className="category-title"
                style={{
                    backgroundImage: `url(${{
                            5: "images/flags/Italy.png",
                            6: "images/flags/Greece.png",
                            7: "images/flags/france.jpg",
                            8: "images/flags/Japan.png"
                        }[location] || "/images/flags/default.png"
                        })`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    color: "black", // כדי שהטקסט ייראה טוב על רקע התמונה
                    padding: "60px", // מרווח פנימי
                    borderRadius: "12px" // פינות מעוגלות
                }}
            >
                {
                    {
                        5: "Italy",
                        6: "Greece",
                        7: "France",
                        8: "Japan"
                    }[location] || "Unknown Country"
                }
            </h2>
            
            <div className="product-grid">
                {products.length > 0 ? (
                    products.map((product) => (
                        <div key={product._id} className="product-card">
                             <Link to={`/product/${product._id}`}> 
                                <img src={product.image_url} alt={product.name} className="product-image" />
                            </Link>
                            <div className="product-details">
                                <h3 className="product-name">{product.name}</h3>
                                <p className="product-price">Price: ${product.price}</p>
                            </div>
                            <Link to={`/product/${product._id}`} className="add-to-cart-icon" title="View Details">
                                <div className="icon-wrapper">
                                    <AddShoppingCartIcon className="cart-icon" />
                                </div>
                            </Link>
                            
                        </div>
                    ))
                ) : (
                    <p>No products found for this category.</p>
                )}

            </div>
            {/* <ShoppingCart></ShoppingCart> */}
            {/* <ProductModal
                product={selectedProduct}
                isOpen={isModalOpen}
                onClose={closeModal}
            /> */}
        </div>
    );


}
