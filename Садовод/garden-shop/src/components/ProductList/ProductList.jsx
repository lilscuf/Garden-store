import React from "react";
import { useSelector } from "react-redux";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./ProductList.module.css";

export default function ProductList({ filterCategoryId = null }) {
  const { filtered, products, status } = useSelector(s => s.products);

  const list = Array.isArray(filtered) && filtered.length ? filtered : products;

  if (status === "loading") return <p>Загрузка...</p>;
  if (!Array.isArray(list)) return <p>Нет данных</p>;
  if (!list.length) return <p>Товары не найдены</p>;

  const final = filterCategoryId
    ? list.filter(p => p.categoryId === filterCategoryId)
    : list;

  return (
    <div className={styles.grid}>
      {final.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}