import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Button from '@mui/material/Button';
import { useDispatch } from "react-redux";
import { addProd } from "../Store/featuers/shoopingCart/shoopingCartSlice";
import styles from "../Css/productDetails.module.css";

const ProductDetails = ({ cartIconRef }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const imageRef = useRef(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/product/${id}`);
        setProduct(response.data.product);
      } catch (error) {
        console.error("Error fetching product details:", error.response || error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const flyToCart = () => {
    if (!imageRef.current || !cartIconRef?.current) {
      console.warn("Ref לא מאותחלים נכון", imageRef.current, cartIconRef?.current);
      return;
    }

    const image = imageRef.current;
    const cart = cartIconRef.current;

    const imageRect = image.getBoundingClientRect();
    const cartRect = cart.getBoundingClientRect();

    const clone = image.cloneNode(true);
    clone.style.position = "fixed";
    clone.style.top = imageRect.top + "px";
    clone.style.left = imageRect.left + "px";
    clone.style.width = imageRect.width + "px";
    clone.style.height = imageRect.height + "px";
    clone.style.transition = "all 0.8s ease-in-out";
    clone.style.zIndex = 1000;
    clone.style.borderRadius = "10px";
    clone.style.pointerEvents = "none";

    document.body.appendChild(clone);

    requestAnimationFrame(() => {
      clone.style.top = cartRect.top + "px";
      clone.style.left = cartRect.left + "px";
      clone.style.backgroundColor = "black";
      clone.style.border = "2px solid red";
      clone.style.width = "20px";
      clone.style.height = "20px";
      clone.style.opacity = 0.3;
    });

    setTimeout(() => {
      clone.remove();
    }, 800);
  };

  const handleAddToCart = () => {
    dispatch(addProd(product));
    setTimeout(() => {
      flyToCart();
      navigate("/products?category=" + product.code_category);
    }, 50);
  };

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className={styles.productDetailsPage}>
      <div className={styles.productDetailsContainer}>
        <div className={styles.productImageContainer}>
          <img
            ref={imageRef}
            src={"/" + product.image_url}
            alt={product.name}
            className={styles.prodImage}
          />
        </div>
        <div className={styles.productInfo}>
          <h2>{product.name}</h2>
          <p className={styles.productDescription}>{product.description}</p>
          <p>Code: {product.code}</p>
          <p className={styles.productPrice}>Price: ${product.price}</p>
          <Button
            onClick={handleAddToCart}
            variant="contained"
            className={styles.addToCartButton}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
