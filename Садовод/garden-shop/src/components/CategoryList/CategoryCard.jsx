import React from "react";
import styles from "./CategoryCard.module.css";
import { Link } from "react-router-dom";

const BASE_URL = "http://localhost:3333";

export default function CategoryCard({ category }) {
  const imageUrl = `${BASE_URL}${category.image}`;

  return (
    <Link to={`/categories/${category.id}`} className={styles.card}>
      <img src={imageUrl} alt={category.title} />
      <p className={styles.title}>{category.title}</p>
    </Link>
  );
}