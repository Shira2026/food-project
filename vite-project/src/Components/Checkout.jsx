import React, { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { submitOrder, resetOrder } from '../Store/featuers/order/orderSlice';
import { clearCart } from '../Store/featuers/shoopingCart/shoopingCartSlice';
import styles from '../Css/Checkout.module.css';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const dispatch = useDispatch();
    const cart = useSelector(state => state.shoppingCart.arrProd);
    const { status, error } = useSelector(state => state.order);
    const currentUser = useSelector(state => state.user.currentUser);
    const navigate = useNavigate();
    // אתחול פרטי המשתמש
    const [customerDetails, setCustomerDetails] = useState({
        username: "",
        email: "",
        password: "",
        street: "",
        city: "",
        houseNumber: 0,
        phoneNumber: "",
    });

    useEffect(() => {
        console.log("currentUser:", currentUser); // בדוק את מבנה currentUser

        if (currentUser) {
            console.log("currentUser:", currentUser);
            const { username, email, password, street, city, houseNumber, phoneNumber, userCode } = currentUser;
            setCustomerDetails({ username, email, password, street, city, houseNumber, phoneNumber });
            if (!userCode) {
                console.warn("userCode is missing in currentUser!");
            }
        }
    }, [currentUser]);
    

    // חישוב מחיר סופי עם useMemo כדי למנוע חישוב חוזר
    const totalPrice = useMemo(() => 
        cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

    // טיפול בשדות טופס
    const handleChange = ({ target: { name, value } }) => {
        setCustomerDetails(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        if (!currentUser) {
            alert("משתמש לא מזוהה - לא ניתן לבצע הזמנה");
            return;
        }
        console.log("cart", cart);
        console.log("items", cart.map(({ code, quantity }) => ({ productCode: code, quantity })));
        console.log("userCode", currentUser.userCode || currentUser._id);
        console.log("email", currentUser.email);
        
        const orderData = {
            userCode: currentUser.userCode || currentUser._id,
            items: cart.map(({ code, quantity }) => ({ productCode: code, quantity })),
            email: currentUser.email,
          };
          
    
        dispatch(submitOrder(orderData)).then((res) => {
            if (res.meta.requestStatus === "fulfilled") {
                dispatch(clearCart());
                dispatch(resetOrder());
                alert("ההזמנה נשלחה בהצלחה!");
                navigate("/payment");
            } else {
                alert("אירעה שגיאה בשליחת ההזמנה.");
            }
        });
    };
    
    return (
        <div className={styles.checkoutContainer}>
            <h2>Order Summary</h2>

            <h3>Customer Details</h3>
            {['username', 'street', 'city', 'houseNumber', 'phoneNumber'].map(field => (
                <label key={field}>
                    {field.charAt(0).toUpperCase() + field.slice(1)}:
                    <input
                        type={field === 'houseNumber' ? 'number' : 'text'}
                        name={field}
                        value={customerDetails[field]}
                        onChange={handleChange}
                    />
                </label>
            ))}

            <ul className={styles.cartList}>
                {cart.map(({ code, name, quantity, price }) => (
                    <li key={code}>
                        {name} x {quantity} = {price * quantity}₪
                    </li>
                ))}
            </ul>

            <h3>Total Amount: {totalPrice}₪</h3>

            <button onClick={handleSubmit} disabled={cart.length === 0}>
                Confirm Order
            </button>

            {status === 'loading' && <p>Submitting order...</p>}
            {status === 'failed' && <p className={styles.error}>Error: {error}</p>}
        </div>
    );
};

export default Checkout;
