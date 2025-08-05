import React from "react";
import { Link } from "react-router-dom"; // שימוש ב-Link מ-React Router
import "../Css/CategoryItem.css";

const CategoryItem = ({ title, categoryId }) => {
    return (
        <Link to={`/products?category=${categoryId}`} className="category-link">
            {title}
        </Link>
    );
};

export default CategoryItem;
