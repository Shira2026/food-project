import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styles from '../Css/AdminPage.module.css';

export default function UsersPage() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get("http://localhost:3000/auth/getUsers");
                setUsers(response.data.users);
            } catch (error) {
                console.error("Error fetching users:", error);
            }
        };
        fetchUsers();
    }, []);

    return (
        <div className={styles.container}>
            <h2>All Users</h2>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Username</th>
                        <th>Email</th>
                        <th>City</th>
                        <th>Street</th>
                        <th>House Number</th>
                        <th>Phone</th>
                        <th>Admin?</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user._id}>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>{user.city}</td>
                            <td>{user.street}</td>
                            <td>{user.houseNumber}</td>
                            <td>{user.phoneNumber}</td>
                            <td>{user.isAdmin ? "Yes" : "No"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
