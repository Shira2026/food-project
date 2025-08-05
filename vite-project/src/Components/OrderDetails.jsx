import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from '../Css/OrderDetails.module.css';

export default function OrderDetails() {
    const { orderCode } = useParams();
    const [order, setOrder] = useState(null);
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const response = await axios.get(`http://localhost:3000/api/orders/byCode/${orderCode}`);
                setOrder(response.data.order);
                setProducts(response.data.products);
            } catch (error) {
                console.error("Error loading order details:", error);
            }
        };
        fetchOrder();
    }, [orderCode]);

    const handleDelete = async () => {
        const confirmDelete = window.confirm("Are you sure you want to delete this order?");
        if (!confirmDelete) return;

        if (new Date(order.dueDate) < new Date()) {
            alert("You cannot delete an order past its due date.");
            return;
        }

        try {
            await axios.delete(`http://localhost:3000/api/deleteOrder/${orderCode}`);
            alert("Order deleted successfully.");
            navigate(-1);
        } catch (err) {
            alert("Error deleting order.");
        }
    };

    if (!order) return <p className={styles.loading}>Loading...</p>;

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Order Details #{order.orderCode}</h2>
            <div className={styles.details}>
                <p><strong>Date:</strong> {new Date(order.orderDate).toLocaleDateString()}</p>
                <p><strong>Due:</strong> {new Date(order.dueDate).toLocaleDateString()}</p>
                <p><strong>Customer Code:</strong> {order.userCode}</p>
            </div>

            <h3 className={styles.subTitle}>Ordered Products</h3>
            <ul className={styles.productList}>
                {products.map((p, i) => (
                    <li key={i} className={styles.productItem}>
                        <span className={styles.productName}>Product Name: {p.productName}</span>
                        <span className={styles.productCode}>Product Code: {p.productCode}</span>
                        <span className={styles.productQuantity}>Quantity: {p.quantity}</span>
                        <span className={styles.productPrice}>Price: {p.price} ₪</span>
                    </li>
                ))}
            </ul>

            <div className={styles.actions}>
                <button onClick={handleDelete} className={styles.deleteButton}>🗑 Delete</button>
                <button onClick={() => navigate(-1)} className={styles.backButton}>🔙 Back</button>
            </div>
        </div>
    );
}
