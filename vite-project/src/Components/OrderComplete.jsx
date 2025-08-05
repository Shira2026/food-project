import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearCart } from "../Store/featuers/shoopingCart/shoopingCartSlice"; // ייבוא הפעולה לניקוי הסל

export default function OrderComplete() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleNavigate = () => {
        dispatch(clearCart()); // ניקוי הסל
        navigate("/"); // ניתוב לדף הבית
    };

    return (
        <>
            <div>
                <h2>Order Completed</h2>
                <p>Thank you for your purchase!</p>
            </div>
            <button onClick={handleNavigate} type="button">Come back to home page</button>
        </>
    );
}
