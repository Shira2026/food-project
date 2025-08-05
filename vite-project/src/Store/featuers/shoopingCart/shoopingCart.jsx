import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { deleteProd, updateQuantity } from "./shoopingCartSlice";
import styles from "../../../Css/shoppingCart.module.css";

export default function ShoppingCart() {
    const shop = useSelector((state) => state.shoppingCart.arrProd);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const totalPrice = shop.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    const handleIncrease = (itemCode) => {
        dispatch(updateQuantity({ code: itemCode, quantity: 1 }));
    };

    const handleDecrease = (itemCode) => {
        dispatch(updateQuantity({ code: itemCode, quantity: -1 }));
    };

    return (
        <div className={styles.shoppingCartWrapper}>
            {shop.length === 0 ? (
                <div className={styles.emptyCartWrapper}>
                    <p className={styles.emptyCartMessage}>🛒 No items in your cart yet!</p>
                    <button className={styles.backToShopButton} onClick={() => navigate("/")}>
                        Back to Shop
                    </button>
                </div>
            ) : (
                <>
                    <div className={styles.tashlom}>
                        <div className={styles.totalPrice}>Total: {totalPrice} ₪</div>
                        <button
                            className={styles.purchaseButton}
                            onClick={() => navigate("/checkout")}>
                            Order Now
                        </button>
                    </div>

                    <div className={styles.shoppingCartContainer}>
                        <ul>
                            {shop.map(item => (
                                <li key={item.code} className={styles.productItem}>
                                    <button
                                        onClick={() => {
                                            console.log("Deleting item with code:", item.code);
                                            dispatch(deleteProd(item.code));
                                        }}
                                        className={styles.removeButton}>
                                        🗑 Remove
                                    </button>

                                    <div className={styles.quantityControl}>
                                        <button onClick={() => handleDecrease(item.code)} className={styles.quantityButton}>-</button>
                                        <span className={styles.quantityText}>{item.quantity}</span>
                                        <button onClick={() => handleIncrease(item.code)} className={styles.quantityButton}>+</button>
                                    </div>

                                    <div className={styles.productDetails}>
                                        <div>
                                            <p className={styles.productName}>{item.name}</p><br />
                                            <p className={styles.productPrice}>{item.price} ₪</p>
                                        </div>
                                    </div>
                                    <img src={"/" + item.image_url} alt={item.name} className={styles.productImage} />
                                </li>
                            ))}
                        </ul>
                    </div>
                </>
            )}
        </div>
    );
}
