import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import styles from "./CategoriesPage.module.css";

const BASE_URL = "http://localhost:3333";

export default function CategoriesPage() {
  const { categories, status } = useSelector((state) => state.categories);

  if (status === "loading") return <p>Loading...</p>;
  if (status === "failed") return <p>Error loading categories</p>;

  // ✅ защита от undefined
  if (!Array.isArray(categories)) return <p>No categories</p>;

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Categories</h1>

      <div className={styles.grid}>
        {categories.map((cat) => {
          const imageUrl =
            cat.image?.startsWith("http")
              ? cat.image
              : `${BASE_URL}${cat.image}`;

          return (
            <Link
              to={`/categories/${cat.id}`}
              key={cat.id}
              className={styles.card}
            >
              <img src={imageUrl} alt={cat.title} />
              <h3>{cat.title}</h3>
            </Link>
          );
        })}
      </div>
    </div>
  );
}