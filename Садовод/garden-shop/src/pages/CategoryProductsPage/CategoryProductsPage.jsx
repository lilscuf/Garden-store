import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../../store/productsSlice";
import Filters from "../../components/Filters/Filters";
import ProductCard from "../../components/ProductCard/ProductCard";
import styles from "./CategoryProductsPage.module.css";

export default function CategoryProductsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { products, filtered, status } = useSelector((s) => s.products);
  const { categories } = useSelector((s) => s.categories);

  useEffect(() => {
    if (!products.length) dispatch(fetchProducts());
  }, [dispatch, products.length]);

  const category = categories?.find((c) => c.id === Number(id));

  const categoryProducts = filtered.filter(
    (p) => p.categoryId === Number(id)
  );

  if (status === "loading") return <p>Loading...</p>;

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{category?.title}</h1>

      <Filters />

      <div className={styles.grid}>
        {categoryProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}