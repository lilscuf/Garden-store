import React from "react";
import styles from "./Header.module.css";
import { NavLink, Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header() {
  const cartItems = useSelector((state) => state.cart.items);

  const count = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link className={styles.logo} to="/">
          <img src="/logo.png" alt="Logo" />
        </Link>

        <nav className={styles.nav}>
          <NavLink className={styles.link} to="/">Main Page</NavLink>
          <NavLink className={styles.link} to="/categories">Categories</NavLink>
          <NavLink className={styles.link} to="/catalog">All products</NavLink>
          <NavLink className={styles.link} to="/sales">All sales</NavLink>
        </nav>

        <Link className={styles.cart} to="/cart">
          <img src="/cart.png" alt="Cart" />
          {count > 0 && <div className={styles.count}>{count}</div>}
        </Link>
      </div>
    </header>
  );
}