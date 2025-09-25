import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Diamond, Tag, Sparkles, ShoppingCart, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const allProducts = [
  {
    id: 1,
    name: 'Anillo de Zafiro Celestial',
    price: '€1,200',
    image: 'https://images.unsplash.com/photo-1611652242742-e29264976d7d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Anillos',
    description: 'Un zafiro azul profundo engastado en oro blanco, perfecto para cualquier ocasión especial.'
  },
  {
    id: 2,
    name: 'Collar de Perlas Clásico',
    price: '€850',
    image: 'https://images.unsplash.com/photo-1611652242742-e29264976d7d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Collares',
    description: 'Elegante collar de perlas cultivadas, un clásico atemporal que nunca pasa de moda.'
  },
  {
    id: 3,
    name: 'Pendientes de Diamantes',
    price: '€2,500',
    image: 'https://images.unsplash.com/photo-1611652242742-e29264976d7d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Pendientes',
    description: 'Brillantes diamantes en corte princesa, ideales para añadir un toque de lujo.'
  },
  {
    id: 4,
    name: 'Pulsera de Oro Rosa',
    price: '€600',
    image: 'https://images.unsplash.com/photo-1611652242742-e29264976d7d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Pulseras',
    description: 'Delicada pulsera de oro rosa con pequeños detalles de circonita.'
  },
  {
    id: 5,
    name: 'Anillo de Compromiso Solitario',
    price: '€3,500',
    image: 'https://images.unsplash.com/photo-1611652242742-e29264976d7d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Anillos',
    description: 'El anillo perfecto para sellar tu amor, con un diamante solitario deslumbrante.'
  },
  {
    id: 6,
    name: 'Collar de Esmeraldas',
    price: '€1,800',
    image: 'https://images.unsplash.com/photo-1611652242742-e292643478518-a784f54bc48f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Collares',
    description: 'Un collar vibrante con esmeraldas naturales, que añade un toque de color y sofisticación.'
  },
  {
    id: 7,
    name: 'Set de Joyería Nupcial',
    price: '€4,500',
    image: 'https://images.unsplash.com/photo-1611652242742-e29264976d7d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Sets',
    description: 'Conjunto completo para novias, incluye collar, pendientes y pulsera a juego.'
  }
];

const ProductsPage = () => {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', 'Anillos', 'Collares', 'Pendientes', 'Pulseras', 'Sets'];

  const filteredProducts = selectedCategory === 'Todos'
    ? allProducts
    : allProducts.filter(product => product.category === selectedCategory);

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <motion.section
        className="container mx-auto px-4 py-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-extrabold text-center text-gray-900 mb-6">
          Nuestra Colección
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Explora nuestra exquisita selección de joyas, cada una diseñada para capturar la esencia de la belleza y la elegancia.
        </p>

        {/* Filtros de Categoría */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2
                ${selectedCategory === category
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Filter className="w-5 h-5" /> {category}
            </motion.button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.08 + 0.2 }}
              whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
            >
              <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-3 flex items-center gap-1">
                  <Tag className="w-4 h-4 text-purple-500" /> {product.category}
                </p>
                <p className="text-gray-700 mb-4 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-purple-600 text-3xl font-bold">{product.price}</span>
                  <motion.button
                    onClick={() => addToCart(product)}
                    className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-full font-semibold hover:bg-purple-700 transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Añadir <ShoppingCart className="ml-2 w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default ProductsPage;