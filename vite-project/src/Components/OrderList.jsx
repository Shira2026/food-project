// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import styles from '../Css/OrderList.module.css';

// const OrderList = ({ orders = [] }) => {
//   const navigate = useNavigate();

//   const handleClick = (orderId) => {
//     navigate(`/order/${orderId}`);
//   };

//   return (
//     <div className={styles.orderList}>
//       <h2>ההזמנות שלי</h2>

//       {orders.length === 0 ? (
//         <p>אין לך הזמנות.</p>
//       ) : (
//         <ul className={styles.orderItems}>
//           {orders.map(order => (
//             <li
//               key={order._id}
//               className={styles.orderItem}
//               onClick={() => handleClick(order._id)}
//             >
//               <div>🗓️ תאריך הזמנה: {new Date(order.orderDate).toLocaleDateString()}</div>
//               <div>📦 תאריך יעד: {new Date(order.dueDate).toLocaleDateString()}</div>
//               <div>💰 סה"כ: {order.totalPrice} ₪</div>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default OrderList;
