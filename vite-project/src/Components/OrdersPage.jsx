import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from '../Css/OrdersPage.module.css';

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrders();
    }, []);

    useEffect(() => {
        filterByDate();
    }, [orders, startDate, endDate]);

    const fetchOrders = async () => {
        try {
            const response = await axios.get('http://localhost:3000/api/getOrders');
            setOrders(response.data.orders);
        } catch (error) {
            console.error('Error fetching orders:', error);
        }
    };

    const filterByDate = () => {
        let filtered = orders;

        if (startDate) {
            filtered = filtered.filter(order =>
                new Date(order.orderDate) >= new Date(startDate)
            );
        }

        if (endDate) {
            filtered = filtered.filter(order =>
                new Date(order.orderDate) <= new Date(endDate)
            );
        }

        setFilteredOrders(filtered);
    };

    const handleDelete = async (orderCode) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this order?');
        if (!confirmDelete) return;

        try {
            await axios.delete(`http://localhost:3000/api/deleteOrder/${orderCode}`);
            alert('Order deleted successfully');
            fetchOrders();
        } catch (error) {
            alert('Error deleting order');
            console.error('Delete error:', error);
        }
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>All Orders</h2>

            <div className={styles.filterContainer}>
                <label>
                    From:
                    <input
                        type="date"
                        value={startDate}
                        onChange={e => setStartDate(e.target.value)}
                        className={styles.dateInput}
                    />
                </label>

                <label>
                    To:
                    <input
                        type="date"
                        value={endDate}
                        onChange={e => setEndDate(e.target.value)}
                        className={styles.dateInput}
                    />
                </label>
            </div>

            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Order Number</th>
                        <th>Order Date</th>
                        <th>Due Date</th>
                        <th>Customer Code</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredOrders.map(order => (
                        <tr key={order._id}>
                            <td>{order.orderCode}</td>
                            <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                            <td>{new Date(order.dueDate).toLocaleDateString()}</td>
                            <td>{order.userCode}</td>
                            <td>
                                <button
                                    onClick={() => navigate(`/orders/${order.orderCode}`)}
                                    className={styles.detailsButton}
                                >
                                    Details
                                </button>

                                <button
                                    onClick={() => handleDelete(order.orderCode)}
                                    className={styles.deleteButton}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
