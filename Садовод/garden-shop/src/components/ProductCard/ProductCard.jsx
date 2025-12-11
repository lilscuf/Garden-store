import React from "react";
import styles from "./ProductCard.module.css";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/cartSlice";

const BASE_URL = "http://localhost:3333";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const hasDiscount =
    product.discont_price &&
    Number(product.discont_price) < Number(product.price);

  const discountPercent = hasDiscount
    ? Math.round(100 - (product.discont_price / product.price) * 100)
    : null;

  const imageUrl = product.image?.startsWith("http")
    ? product.image
    : `${BASE_URL}${product.image}`;

  const onAdd = () => {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        discont_price: product.discont_price,
        image: product.image,
      })
    );
  };

  return (
    <div className={styles.card}>
      {/* Image */}
      <div className={styles.imageWrap}>
        <Link to={`/product/${product.id}`}>
          <img className={styles.img} src={imageUrl} alt={product.title} />
        </Link>

        {/* Discount badge */}
        {hasDiscount && <div className={styles.badge}>-{discountPercent}%</div>}
      </div>

      {/* Info */}
      <div className={styles.body}>
        <Link to={`/product/${product.id}`} className={styles.title}>
          {product.title}
        </Link>

        <div className={styles.priceRow}>
          {hasDiscount ? (
            <>
              <span className={styles.newPrice}>${product.discont_price}</span>
              <span className={styles.oldPrice}>${product.price}</span>
            </>
          ) : (
            <span className={styles.newPrice}>${product.price}</span>
          )}
        </div>

        <button className={styles.btn} onClick={onAdd}>
          Add to cart
        </button>
      </div>
    </div>
  );
}
