import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage/HomePage';
import CatalogPage from './pages/CatalogPage/CatalogPage';
import ProductPage from './pages/ProductPage/ProductPage';
import CartPage from './pages/CartPage/CartPage';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import AllSalesPage from './pages/AllSalesPage/AllSalesPage';
import CategoriesPage from './pages/CategoriesPage/CategoriesPage';
import CategoryProductsPage from "./pages/CategoryProductsPage/CategoryProductsPage";


import { useDispatch } from 'react-redux';
import { fetchProducts } from './store/productsSlice';
import { fetchCategories } from './store/categoriesSlice';

export default function App(){
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Header />
      <main style={{ padding: '20px',   marginTop: '91px' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/sales" element={<AllSalesPage />} />
          <Route path="/categories" element={<CategoriesPage />} />

          <Route path="/categories/:id" element={<CategoryProductsPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>
      <Footer/>
    </BrowserRouter>
  );
}