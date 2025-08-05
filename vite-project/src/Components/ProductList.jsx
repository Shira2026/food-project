import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import '../Css/ProductList.css';

export default function ProductList() {
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();
    const isAdmin = useSelector((state) => state.user.isAdmin);

    useEffect(() => {
        axios.get("http://localhost:3000/")
            .then(response => {
                setCategories(response.data);
            })
            .catch(error => {
                console.error("Error fetching categories:", error);
            });
    }, []);

    const handleNavigation = (location) => {
        navigate(`/by-location?location=${location}`);
    };

    return (
        (!isAdmin &&
        <div className="product-list">
            <h1>The place where it all begins Behind the scenes</h1>
            {/* כותרת מרכזית מעל התמונות */}
            <div className="text-section">
                <h2>Our Products</h2>
                <p>Explore our categories and enjoy a wide selection of pastries, breads, and desserts.</p>
            </div>

            {/* רשת התמונות */}
            <div className="image-grid">
                {categories.slice(0, 4).map((category, index) => (
                    <div
                        key={category.id}
                        className={`category category-${index + 1}`}
                        onClick={() => handleNavigation(category.categoryCode)}
                    >
                        <img src={category.image} alt={`Category: ${category.categoryName}`} />
                        <div className="image-text">{category.categoryName}</div>
                    </div>
                ))}
            </div>
        </div>)
    );
}
