import React from "react";
import styles from "./Button.module.css";

export default function Button({ children, type = "green", ...props }) {
  const className =
    type === "white"
      ? `${styles.btn} ${styles.btn_white}`
      : styles.btn;

  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}