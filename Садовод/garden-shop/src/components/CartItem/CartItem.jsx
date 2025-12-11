import React from "react";
import styles from "./CartItem.module.css";
import { useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseCount,
  decreaseCount,
} from "../../store/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  const price = item.discont_price || item.price;
  const total = price * item.count;

  return (
    <div className={styles.item}>
      <img
        src={`http://localhost:3333${item.image}`}
        alt={item.title}
        className={styles.img}
      />

      <div className={styles.info}>
        <h3 className={styles.title}>{item.title}</h3>

        <div className={styles.countRow}>
          <button onClick={() => dispatch(decreaseCount(item.id))}>-</button>
          <span>{item.count}</span>
          <button onClick={() => dispatch(increaseCount(item.id))}>+</button>
        </div>
      </div>

      <div className={styles.price}>${total.toFixed(2)}</div>

      <button
        className={styles.remove}
        onClick={() => dispatch(removeFromCart(item.id))}
      >
        ×
      </button>
    </div>
  );
}