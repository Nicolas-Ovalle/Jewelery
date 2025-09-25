import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Diamond, Star, Tag, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const featuredProducts = [
    {
      id: 1,
      name: 'Anillo de Zafiro Celestial',
      price: '€1,200',
      image: 'https://images.unsplash.com/photo-1611652242742-e29264976d7d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: 'Un zafiro azul profundo engastado en oro blanco, perfecto para cualquier ocasión especial.'
    },
    {
      id: 2,
      name: 'Collar de Perlas Clásico',
      price: '€850',
      image: 'https://images.unsplash.com/photo-1611652242742-e29264976d7d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: 'Elegante collar de perlas cultivadas, un clásico atemporal que nunca pasa de moda.'
    },
    {
      id: 3,
      name: 'Pendientes de Diamantes',
      price: '€2,500',
      image: 'https://images.unsplash.com/photo-1611652242742-e29264976d7d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: 'Brillantes diamantes en corte princesa, ideales para añadir un toque de lujo.'
    }
  ];

  const promotions = [
    {
      id: 1,
      name: 'Oferta en Collares',
      originalPrice: '€1,200',
      discountPrice: '€960',
      discount: '20%',
      image: 'https://images.unsplash.com/photo-1574179208501-42ad8b7d2b3f?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: '¡Hasta el 20% off en todos los collares! Perfecto para regalar o consentirte.',
      category: 'Collares'
    },
    {
      id: 2,
      name: 'Set Nupcial Exclusivo',
      originalPrice: '€4,500',
      discountPrice: '€3,825',
      discount: '15%',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: 'Conjunto completo para novias con descuento especial. ¡No te lo pierdas!',
      category: 'Sets'
    },
    {
      id: 3,
      name: 'Pendientes Brillantes',
      originalPrice: '€800',
      discountPrice: '€640',
      discount: '20%',
      image: 'https://images.unsplash.com/photo-1556228577-0a3c2a5a9d30?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: 'Pendientes con descuento por tiempo limitado. ¡Brilla con estilo!',
      category: 'Pendientes'
    }
  ];

  return (
    <div className="pt-20"> {/* Offset for fixed header */}
      {/* Hero Section */}
      <motion.section
        className="relative h-[600px] bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1599643478518-a784f54bc48f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}>
          <div className="absolute inset-0 bg-black opacity-50"></div>
        </div>
        <div className="relative z-10 text-center">
          <motion.h1
            className="text-5xl md:text-7xl font-extrabold mb-4 drop-shadow-lg"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Descubre la Elegancia
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Joyas que cuentan historias, diseñadas para brillar contigo.
          </motion.p>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7, duration: 0.5, type: "spring", stiffness: 200 }}
          >
            <Link
              to="/productos"
              className="inline-flex items-center px-8 py-4 bg-white text-purple-600 rounded-full text-lg font-semibold shadow-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Explorar Colección <Sparkles className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Featured Products Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.h2
          className="text-4xl font-bold text-center text-gray-900 mb-12"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Nuestras Joyas Destacadas
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.4 }}
              whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
            >
              <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-purple-600 text-3xl font-bold">{product.price}</span>
                  <Link
                    to={`/productos/${product.id}`}
                    className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-full font-semibold hover:bg-purple-700 transition-colors duration-300"
                  >
                    Ver Detalles <Diamond className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Promotions Section */}
      <section className="bg-gradient-to-r from-amber-50 to-orange-50 py-16">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl font-bold text-center text-gray-900 mb-4"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            ¡Promociones Especiales!
          </motion.h2>
          <motion.p
            className="text-xl text-center text-gray-600 mb-12 max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            No te pierdas estas ofertas limitadas. ¡Brilla con descuentos increíbles!
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {promotions.map((promo, index) => (
              <motion.div
                key={promo.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden border border-amber-200 relative"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.4 }}
                whileHover={{ scale: 1.03, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}
              >
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                  <Tag className="w-3 h-3" /> {promo.discount}
                </div>
                <img src={promo.image} alt={promo.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-amber-500" />
                    <span className="text-sm text-gray-500">Oferta limitada</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{promo.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{promo.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-2xl font-bold text-amber-600">{promo.discountPrice}</span>
                      <span className="ml-2 text-gray-400 line-through text-sm">{promo.originalPrice}</span>
                    </div>
                  </div>
                  <Link
                    to={`/productos?category=${promo.category.toLowerCase()}`}
                    className="w-full inline-flex items-center justify-center px-6 py-3 bg-amber-500 text-white rounded-full font-semibold hover:bg-amber-600 transition-colors duration-300"
                  >
                    Ver Oferta <Sparkles className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <motion.section
        className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16 text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Encuentra la Joya Perfecta</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Cada pieza es una obra de arte, creada con pasión y precisión para celebrar tus momentos más preciados.
          </p>
          <Link
            to="/productos"
            className="inline-flex items-center px-8 py-4 bg-white text-purple-600 rounded-full text-lg font-semibold shadow-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            Ver Toda la Colección <Star className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </motion.section>
    </div>
  );
};

export default HomePage;