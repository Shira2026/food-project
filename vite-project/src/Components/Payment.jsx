import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../Css/payment.module.css";

export default function Payment() {
    const navigate = useNavigate();
    const [paymentMethod, setPaymentMethod] = useState("creditCard");
    const [cardNumber, setCardNumber] = useState("");
    const [cvv, setCvv] = useState("");
    const [expiration, setExpiration] = useState("");

    const handlePayment = (e) => {
        e.preventDefault();
        navigate("/order-complete");
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.card}>
                <h2 className={styles.title}>Payment Details</h2>

                <div className={styles.methodSelector}>
                    <div 
                        className={`${styles.method} ${paymentMethod === "creditCard" ? styles.active : ""}`}
                        onClick={() => setPaymentMethod("creditCard")}
                    >
                        💳 Credit Card
                    </div>
                    <div 
                        className={`${styles.method} ${paymentMethod === "paypal" ? styles.active : ""}`}
                        onClick={() => setPaymentMethod("paypal")}
                    >
                        🅿️ PayPal
                    </div>
                </div>

                {paymentMethod === "creditCard" && (
                    <form onSubmit={handlePayment} className={styles.form}>
                        <input
                            type="text"
                            placeholder="Card Number"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            required
                            className={styles.input}
                        />
                        <div className={styles.row}>
                            <input
                                type="text"
                                placeholder="MM/YY"
                                value={expiration}
                                onChange={(e) => setExpiration(e.target.value)}
                                required
                                className={styles.input}
                            />
                            <input
                                type="text"
                                placeholder="CVV"
                                value={cvv}
                                onChange={(e) => setCvv(e.target.value)}
                                required
                                className={styles.input}
                            />
                        </div>
                        <button type="submit" className={styles.payButton}>
                            Complete Payment
                        </button>
                    </form>
                )}

                {paymentMethod === "paypal" && (
                    <div className={styles.paypalInfo}>
                        <p>You'll be redirected to PayPal to complete your purchase.</p>
                        <button onClick={handlePayment} className={styles.payButton}>
                            Continue with PayPal
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
