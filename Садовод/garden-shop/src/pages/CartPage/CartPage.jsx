import React, { useState, useEffect } from "react";
import styles from "./CartPage.module.css";
import { useSelector, useDispatch } from "react-redux";
import { changeQty, removeFromCart, clearCart } from "../../store/cartSlice";
import OrderModal from "../../components/OrderModal/OrderModal";

const BASE_URL = "http://localhost:3333";

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("orderForm"));
    if (saved) setForm(saved);
  }, []);

  const total = items.reduce((sum, item) => {
    const price = Number(item.discont_price ?? item.price);
    return sum + price * item.qty;
  }, 0);

  const validate = () => {
    const phoneOk = /^\+?[0-9]{10,15}$/.test(form.phone);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

    if (!form.name.trim()) return false;
    if (!phoneOk) return false;
    if (!emailOk) return false;
    return true;
  };

  const handleOrder = () => {
    if (!validate()) {
      alert("Please fill the form correctly");
      return;
    }

    // сохраняем данные
    localStorage.setItem("orderForm", JSON.stringify(form));

    // сначала открываем модалку
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    dispatch(clearCart()); // очищаем корзину только тут
  };

  if (!items.length && !isModalOpen) {
    return (
      <div className={styles.wrapper}>
        <h1 className={styles.title}>Shopping cart</h1>

        <p className={styles.empty}>
          Looks like you have no items in your basket currently
        </p>

        <button
          className={styles.greenBtn }
          onClick={() => (window.location.href = "/")}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Shopping cart</h1>

      <div className={styles.cartLayout}>
        <div className={styles.items}>
          {items.map((p) => {
            const price = Number(p.discont_price ?? p.price);
            const oldPrice = p.discont_price ? Number(p.price) : null;

            const imageUrl = p.image?.startsWith("http")
              ? p.image
              : `${BASE_URL}${p.image}`;

            return (
              <div key={p.productId} className={styles.item}>
                <img src={imageUrl} alt={p.title} className={styles.img} />

                <div className={styles.info}>
                  <h3 className={styles.name}>{p.title}</h3>

                  <div className={styles.qtyBlock}>
                    <button
                      onClick={() =>
                        dispatch(
                          changeQty({
                            productId: p.productId,
                            qty: Math.max(1, p.qty - 1),
                          })
                        )
                      }
                    >
                      –
                    </button>

                    <span>{p.qty}</span>

                    <button
                      onClick={() =>
                        dispatch(
                          changeQty({
                            productId: p.productId,
                            qty: p.qty + 1,
                          })
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className={styles.prices}>
                  <span className={styles.price}>
                    ${(price * p.qty).toFixed(2)}
                  </span>

                  {oldPrice && (
                    <span className={styles.old}>${oldPrice}</span>
                  )}
                </div>

                <button
                  className={styles.remove}onClick={() =>
                    dispatch(removeFromCart(p.productId))
                  }
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>

        <div className={styles.orderBox}>
          <h3>Order details</h3>
          <p>{items.length} items</p>
          <div className={styles.total}>Total ${total.toFixed(2)}</div>

          <input
            placeholder="Name"
            className={styles.input}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            placeholder="Phone number"
            className={styles.input}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <input
            placeholder="Email"
            className={styles.input}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <button className={styles.orderBtn} onClick={handleOrder}>
            Order
          </button>
        </div>
      </div>

      <OrderModal open={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
}