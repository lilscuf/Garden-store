import React from "react";
// import styles from "./HomePage.module.css";
// import Button from "../../components/UI/Button/Button";
import Hero from "../../components/Hero/Hero";
import CategoryList from "../../components/CategoryList/CategoryList";
import DiscountBlock from "../../components/DiscountBlock/DiscountBlock";
import SaleProducts from "../../components/SaleProducts/SaleProducts";
import styles from "../CategoriesPage/CategoriesPage.module.css";
import SaleSlider from "../../components/SaleSlider/SaleSlider";
export default function HomePage() {
  return (
    <>
      <section className="container">
        <Hero />
      </section>

      <section className="container">
          <h1 className={styles.title}>Categories</h1>
          <CategoryList />
      </section>

      <section className="container">
        <DiscountBlock />
      </section>

      <section className="container" style={{ marginTop: "60px" }}>
        <SaleSlider />
      </section>
    </>
  );
}
