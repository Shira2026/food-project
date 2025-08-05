import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserOrders } from '../Store/featuers/order/orderSlice';
import styles from '../Css/MyOrders.module.css';

const MyOrders = () => {
    const dispatch = useDispatch();
    const { currentUser } = useSelector((state) => state.user);
    const { orders, products, status, error } = useSelector((state) => state.order);

    useEffect(() => {
        if (currentUser) {
            dispatch(fetchUserOrders(currentUser.userCode));
            console.log(products)
        }
    }, [dispatch, currentUser]);

    if (status === 'loading') return <p className={styles.loading}>Loading orders...</p>;
    if (status === 'failed') return <p className={styles.error}>Error: {error}</p>;

    const handleClick = (orderId) => {
        console.log(`Navigating to order with ID: ${orderId}`);
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>My Order History</h2>

            {orders.length === 0 ? (
                <p className={styles.noOrders}>You don't have any orders yet.</p>
            ) : (
                <ul className={styles.orderItems}>
                    {orders.map(order => (
                        <li
                            key={order._id}
                            className={styles.orderItem}
                            onClick={() => handleClick(order._id)}
                        >
                            <div>Order Date: {new Date(order.orderDate).toLocaleDateString('he-IL')}</div>
                            <div>Due Date: {new Date(order.dueDate).toLocaleDateString('he-IL')}</div>

                            <ul className={styles.cartList}>
                                {Array.isArray(order.cart) && order.cart.map((item, index) => {
                                    const product = products.find(p => p._id === item._id);
                                    if (!product) return null;

                                    return (
                                        <li key={index} className={styles.cartItem}>
                                            <img
                                                src={`http://localhost:3000/${product.image_url}`}
                                                alt={product.name}
                                                className={styles.productImage}
                                            />
                                            <div>{product.name} × {item.quantity}</div>
                                            <div>{(product.price * item.quantity).toFixed(2)} ₪</div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default MyOrders;
