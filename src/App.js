import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast'; // Necesitarás instalar react-hot-toast
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage'; // Importa la página del carrito
import { CartProvider } from './context/CartContext'; // Importa el proveedor del carrito

export default function App() {
  return (
    <Router>
      <CartProvider> {/* Envuelve toda la aplicación con el proveedor del carrito */}
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/productos" element={<ProductsPage />} />
              <Route path="/carrito" element={<CartPage />} /> {/* Ruta para el carrito */}
              {/* Aquí podrías añadir más rutas, como /productos/:id para detalles de un producto */}
              {/* <Route path="/contacto" element={<ContactPage />} /> */}
            </Routes>
          </main>
          <Footer />
          <Toaster position="bottom-right" reverseOrder={false} /> {/* Para las notificaciones */}
        </div>
      </CartProvider>
    </Router>
  );
}