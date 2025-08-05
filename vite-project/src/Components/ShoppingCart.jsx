import React, { useEffect, useRef, useState, forwardRef } from "react";
import { useSelector } from "react-redux";
import { styled } from "@mui/material/styles";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Badge, { badgeClasses } from "@mui/material/Badge";
import { useNavigate } from 'react-router-dom';

const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -5px;
    right: -5px;
    font-size: 14px;
    padding: 5px;
    min-width: 20px;
    height: 20px;
  }
`;

const ShoppingCart = forwardRef((props, ref) => {
  const totalItems = useSelector((state) =>
    state.shoppingCart?.arrProd?.reduce((acc, p) => acc + p.quantity, 0)
  );
  const [animate, setAnimate] = useState(false);
  const prevItems = useRef(totalItems);
  const navigate = useNavigate();

  useEffect(() => {
    if (totalItems > prevItems.current) {
      setAnimate(true);
      const timeout = setTimeout(() => setAnimate(false), 500);
      prevItems.current = totalItems;
      return () => clearTimeout(timeout);
    }
  }, [totalItems]);

  return (
    <div
      className="shopping-cart"
      ref={ref}
      onClick={() => navigate("/cart")}
      style={{ cursor: "pointer" }}
    >
      <CartBadge badgeContent={totalItems} color="error">
        <ShoppingCartIcon fontSize="large" />
      </CartBadge>
    </div>
  );
});

export default ShoppingCart;
