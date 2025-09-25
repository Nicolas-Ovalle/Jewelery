import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { Trash, Minus, Plus, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <motion.div
        className="pt-20 min-h-[calc(100vh-150px)] flex flex-col items-center justify-center bg-gray-50 px-4 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <ShoppingCart className="w-24 h-24 text-gray-300 mb-6" />
        <h1 className="text-3xl font-bold text-gray-800 mb-3">Tu carrito está vacío</h1>
        <p className="text-lg text-gray-600 mb-8">Parece que aún no has añadido ninguna joya. ¡Es hora de brillar!</p>
        <Link
          to="/productos"
          className="inline-flex items-center px-8 py-4 bg-purple-600 text-white rounded-full text-lg font-semibold shadow-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-105"
        >
          Explorar Joyas
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="pt-20 container mx-auto px-4 py-12 min-h-[calc(100vh-150px)]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-10">Tu Carrito de Compras</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-800">Productos ({cartItems.length})</h2>
            <motion.button
              onClick={clearCart}
              className="flex items-center gap-2 text-red-500 hover:text-red-700 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Trash className="w-5 h-5" /> Vaciar Carrito
            </motion.button>
          </div>

          <div className="space-y-6">
            {cartItems.map((item) => (
              <motion.div
                key={item.id}
                className="flex items-center gap-4 border-b border-gray-100 pb-4 last:border-b-0 last:pb-0"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg shadow-sm" />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                  <p className="text-gray-600">{item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Minus className="w-4 h-4" />
                  </motion.button>
                  <span className="font-medium text-lg text-gray-800 w-8 text-center">{item.quantity}</span>
                  <motion.button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Plus className="w-4 h-4" />
                  </motion.button>
                </div>
                <motion.button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 rounded-full text-red-500 hover:bg-red-100 transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Trash className="w-5 h-5" />
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1 bg-white rounded-xl shadow-lg p-6 h-fit sticky top-24">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 pb-4 border-b border-gray-200">Resumen del Pedido</h2>
          <div className="flex justify-between items-center text-xl font-medium text-gray-700 mb-4">
            <span>Subtotal:</span>
            <span>€{getTotalPrice().toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-xl font-medium text-gray-700 mb-6 pb-4 border-b border-gray-200">
            <span>Envío:</span>
            <span>Gratis</span> {/* Puedes añadir lógica de envío aquí */}
          </div>
          <div className="flex justify-between items-center text-3xl font-bold text-gray-900 mb-8">
            <span>Total:</span>
            <span>€{getTotalPrice().toFixed(2)}</span>
          </div>
          <motion.button
            onClick={() => alert('¡Procediendo al pago! (Aquí iría la integración real de la pasarela)')}
            className="w-full inline-flex items-center justify-center px-8 py-4 bg-purple-600 text-white rounded-full text-lg font-semibold shadow-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-105"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Proceder al Pago
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default CartPage;