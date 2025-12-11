import React, { useState } from "react";
import styles from "./Filters.module.css";
import Button from "../UI/Button/Button";
import { useDispatch } from "react-redux";
import { applyFilters } from "../../store/productsSlice";

export default function Filters() {
  const dispatch = useDispatch();

  const [sort, setSort] = useState("default");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [onlyDiscount, setOnlyDiscount] = useState(false);

  const submit = () => {
    dispatch(applyFilters({ sort, from, to, onlyDiscount }));
  };

  return (
    <div className={styles.filters}>
      {/* SORT */}
      <div className={styles.filter}>
        <p className={styles.label}>Sort by</p>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className={styles.select}>
          <option value="default">Default</option>
          <option value="asc">Price: Low to high</option>
          <option value="desc">Price: High to low</option>
        </select>
      </div>

      {/* PRICE RANGE */}
      <div className={styles.filter}>
        <p className={styles.label}>Price</p>
        <div className={styles.range}>
          <input
            type="number"
            placeholder="from"
            className={styles.input}
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
          <input
            type="number"
            placeholder="to"
            className={styles.input}
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>
      </div>

      {/* DISCOUNT CHECKBOX */}
      <label className={styles.checkbox_row}>
        <input
          type="checkbox"
          checked={onlyDiscount}
          onChange={() => setOnlyDiscount(!onlyDiscount)}
        />
        Discounted items
      </label>

      <Button onClick={submit}>Apply</Button>
    </div>
  );
}