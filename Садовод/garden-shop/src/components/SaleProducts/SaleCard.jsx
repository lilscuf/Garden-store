import React from "react";
import styles from "./SaleProducts.module.css";
import { Link } from "react-router-dom";

export default function SaleCard({ product }) {
  const discount = Math.round(
    ((product.price - product.discont_price) / product.price) * 100
  );

  return (
    <Link to={`/product/${product.id}`} className={styles.card}>
      <div className={styles.imgWrap}>
        <img src={product.image} alt={product.name} />
        <span className={styles.badge}>-{discount}%</span>
      </div>

      <p className={styles.name}>{product.name}</p>

      <div className={styles.priceRow}>
        <span className={styles.newPrice}>${product.discont_price}</span>
        <span className={styles.oldPrice}>${product.price}</span>
      </div>
    </Link>
  );
}