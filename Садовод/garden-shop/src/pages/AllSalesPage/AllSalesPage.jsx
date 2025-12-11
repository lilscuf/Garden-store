import React from "react";
import { useSelector } from "react-redux";
import ProductCard from "../../components/ProductCard/ProductCard";
import styles from "./AllSalesPage.module.css";

export default function AllSalesPage() {
  const { products } = useSelector(state => state.products);

  const saleItems = products.filter(p => p.discont_price);

  return (
    <div className={styles.page}>
      <h1>All sales</h1>

      <div className={styles.grid}>
        {saleItems.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}