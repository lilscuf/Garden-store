import React from "react";
import { useSelector } from "react-redux";
import SaleCard from "./SaleCard";
import styles from "./SaleProducts.module.css";

export default function SaleProducts() {

  // ТУТ ПРАВИЛЬНЫЙ SELECTOR
  const products = useSelector(state => state.products.products) || [];

  // Фильтрация товаров со скидкой
  const saleItems = products.filter(
    p => p.discont_price && p.discont_price < p.price
  );

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Sale</h2>

      <div className={styles.grid}>
        {saleItems.map(product => (
          <SaleCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}