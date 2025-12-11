import React, { useRef } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import styles from "./SaleSlider.module.css";

export default function SaleSlider() {
  const sliderRef = useRef(null);
  const products = useSelector((state) => state.products.products) || [];

  const saleItems = products.filter(
    (p) => p.discont_price && p.discont_price < p.price
  );

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -260,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 260,
      behavior: "smooth",
    });
  };

  return (
    <section className={styles.section}>
      <div className={styles.top}>
        <h2>Sale</h2>
        <Link to="/sales" className={styles.link}>
          All sales
        </Link>
      </div>

      <div className={styles.wrap}>
        <button className={styles.arrowLeft} onClick={scrollLeft}>❮</button>

        <div className={styles.slider} ref={sliderRef}>
          {saleItems.map((product) => (
            <div className={styles.card} key={product.id}>
              <img
                src={`http://localhost:3333${product.image}`}
                alt={product.title}
              />

              <p className={styles.title}>{product.title}</p>

              <div className={styles.prices}>
                <span className={styles.discount}>
                  ${product.discont_price}
                </span>
                <span className={styles.price}>${product.price}</span>

                <span className={styles.percent}>
                  -
                  {Math.round(
                    100 - (product.discont_price / product.price) * 100
                  )}
                  %
                </span>
              </div>
            </div>
          ))}
        </div>

        <button className={styles.arrowRight} onClick={scrollRight}>❯</button>
      </div>
    </section>
  );
}