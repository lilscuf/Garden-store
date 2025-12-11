import React, { useState } from "react";
import styles from "./DiscountBlock.module.css";
import Button from "../UI/Button/Button";

export default function DiscountBlock() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log("Send discount form:", form);
  };

  return (
    <section className={styles.block}>
      <img
        src="/images/home/gift.png"
        alt="gift"
        className={styles.image}
      />
      <div className={styles.left}>
        <h2 className={styles.title}>5% off on the first order</h2>

        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            type="tel"
            placeholder="Phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />
          <input
            type="email"
            placeholder="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          <Button type="submit">Get a discount</Button>
        </form>
      </div>


    </section>
  );
}