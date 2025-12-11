import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <h2 className={styles.title}>Contact</h2>

      <div className={styles.grid}>
        {/* PHONE */}
        <div className={styles.card}>
          <p className={styles.label}>Phone</p>
          <p className={styles.value}>+7 (499) 350-66-04</p>
        </div>

        {/* SOCIALS */}
        <div className={styles.card}>
          <p className={styles.label}>Socials</p>
          <div className={styles.socials}>
            <a href="#">
              <img src="/icons/insta.png" alt="instagram" />
            </a>
            <a href="#">
              <img src="/icons/whatsapp.png" alt="whatsapp" />
            </a>
          </div>
        </div>

        {/* ADDRESS */}
        <div className={styles.card}>
          <p className={styles.label}>Address</p>
          <p className={styles.value}>
            Dubininskaya Ulitsa, 96, Moscow, Russia, 115093
          </p>
        </div>

        {/* WORKING HOURS */}
        <div className={styles.card}>
          <p className={styles.label}>Working Hours</p>
          <p className={styles.value}>24 hours a day</p>
        </div>
      </div>

      {/* MAP */}
      <div className={styles.mapWrap}>
        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2244.569970278997!2d37.6325!3d55.7180!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b54aac8e799b0f%3A0xd5f6d95e0f12e51e!2sDubininskaya%20Ulitsa%2C%2096!5e0!3m2!1sen!2sru!4v1700000000000"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </footer>
  );
}