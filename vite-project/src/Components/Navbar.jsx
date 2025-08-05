import React, { useEffect, useState } from 'react';
import HomeIcon from '@mui/icons-material/Home';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { Link } from "react-router-dom";
import CategoryItem from './CategoryItem';
import Eden from './LogoHome';
import ShoppingCart from './ShoppingCart';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../Store/featuers/user/userSlice';
import { Button, Typography } from '@mui/material';
import styles from '../Css/Navbar.module.css';

export default function Navbar({ cartIconRef }) {
  const [categories, setCategories] = useState([]);
  const dispatch = useDispatch();

  const currentUser = useSelector((state) => state.user.currentUser);
  const isAdmin = useSelector((state) => state.user.isAdmin);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get("http://localhost:3000/nuvber");
        setCategories(response.data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className={styles.navbar}>
      <Eden />
      <ul className={styles.ul}>
        <li className={styles.li}>
          Products
          <ul className={styles.categoryWrapper}>
            {categories.map((category) => (
              <li key={category.categoryCode}>
                <CategoryItem
                  title={category.categoryName}
                  categoryId={category.categoryCode}
                />
              </li>
            ))}
          </ul>
        </li>
        {currentUser && isAdmin && (
          <>
            <li className={styles.li}><Link className={styles.link} to="/admin/add-product">Add Product</Link></li>
            <li className={styles.li}><Link className={styles.link} to="/admin/orders">Orders</Link></li>
            <li className={styles.li}><Link className={styles.link} to="/admin/users">Users</Link></li>
          </>
        )}
        {currentUser && !isAdmin && (
          <li className={styles.li}><Link className={styles.link} to="/my-orders">My Orders History</Link></li>
        )}
      </ul>

      <div className={styles.icon}>
        <Link to="/" style={{ textDecoration: "none", color: "black" }}>
          <HomeIcon fontSize="large" />
        </Link>

        {currentUser && !isAdmin && (
          <ShoppingCart ref={cartIconRef} />
        )}

        {currentUser ? (
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Typography variant="body1" fontWeight="bold">
              {"Hello " + currentUser.username}
            </Typography>
            <Button variant="outlined" color="error" size="small" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        ) : (
          <Link to="/login">
            <AccountCircleIcon style={{ color: "black" }} fontSize="large" />
          </Link>
        )}
      </div>
    </nav>
  );
}
