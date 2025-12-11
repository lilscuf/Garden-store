import styles from "./CatalogPage.module.css";
import Filters from "../../components/Filters/Filters";
import ProductList from "../../components/ProductList/ProductList";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../store/productsSlice";

export default function CatalogPage() {
  const dispatch = useDispatch();
  const status = useSelector(state => state.products.status);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (status === "loading") return <p>Loading...</p>;

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>All products</h1>

      <Filters />

      <ProductList />
    </div>
  );
}