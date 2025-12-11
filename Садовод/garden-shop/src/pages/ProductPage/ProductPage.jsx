import React, { useEffect } from "react";
import styles from "./ProductPage.module.css";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../../store/productsSlice";
import { addToCart } from "../../store/cartSlice";

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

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

  const { selectedProduct, status } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [id, dispatch]);

  if (status === "loading" || !selectedProduct) return <p>Loading...</p>;

  // ✅ приводим к нормальному виду независимо от структуры запроса
  let product = selectedProduct;

  if (Array.isArray(product)) {
    product = product[0];
  }

  if (product?.dataValues) {
    product = product.dataValues;
  }

  if (!product) return <p>Product not found</p>;

  const newPrice = product.discont_price || product.price;
  const oldPrice = product.discont_price ? product.price : null;

  const discount =
    oldPrice && newPrice ? Math.round(100 - (newPrice / oldPrice) * 100) : null;

  return (
    <div className={styles.page}>
      <div className={styles.left}>
        <img
          src={`http://localhost:3333${product.image}`}
          alt={product.title}
          className={styles.bigImg}
        />
      </div>

      <div className={styles.right}>
        <h1 className={styles.title}>{product.title}</h1>

        <div className={styles.priceBlock}>
          <span className={styles.newPrice}>${newPrice}</span>

          {oldPrice && (
            <>
              <span className={styles.oldPrice}>${oldPrice}</span>
              <span className={styles.discountBadge}>-{discount}%</span>
            </>
          )}
        </div>

        <button className={styles.btn} onClick={onAdd}>
          Add to cart
        </button>

        <div className={styles.descBlock}>
          <h3>Description</h3>
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  );
}
