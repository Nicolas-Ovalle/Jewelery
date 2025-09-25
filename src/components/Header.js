import React from 'react';
import { motion } from 'framer-motion';
import { Gem, Menu, ShoppingCart, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // Importa el hook del carrito

const Header = () => {
  const { getTotalItems } = useCart(); // Obtiene el número total de ítems en el carrito

  return (
    <motion.header
      className="bg-white/80 backdrop-blur-lg shadow-md fixed top-0 left-0 right-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-gray-900">
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <Gem className="w-8 h-8 text-purple-600" />
          </motion.div>
          Joyería Brillante
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-gray-600 hover:text-purple-600 font-medium transition-colors duration-300">Inicio</Link>
          <Link to="/productos" className="text-gray-600 hover:text-purple-600 font-medium transition-colors duration-300">Productos</Link>
          <Link to="/contacto" className="text-gray-600 hover:text-purple-600 font-medium transition-colors duration-300">Contacto</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/carrito" // Enlace al carrito
            className="relative p-2 rounded-full text-gray-600 hover:bg-gray-100 hover:text-purple-600 transition-colors duration-300"
          >
            <ShoppingCart className="w-6 h-6" />
            {getTotalItems() > 0 && (
              <motion.span
                className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                {getTotalItems()}
              </motion.span>
            )}
          </Link>
          <motion.button
            className="p-2 rounded-full text-gray-600 hover:bg-gray-100 hover:text-purple-600 transition-colors duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <User className="w-6 h-6" />
          </motion.button>
          <motion.button
            className="md:hidden p-2 rounded-full text-gray-600 hover:bg-gray-100 hover:text-purple-600 transition-colors duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Menu className="w-6 h-6" />
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;