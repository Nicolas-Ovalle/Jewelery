import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <motion.footer
      className="bg-gray-900 text-white py-8 mt-12"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
    >
      <div className="container mx-auto px-4 text-center">
        <p className="text-lg font-semibold mb-4">Joyería Brillante</p>
        <p className="text-gray-400 mb-2">Tu destino para joyas únicas y elegantes.</p>
        <p className="text-gray-400 flex items-center justify-center gap-2">
          Hecho con <Heart className="w-4 h-4 text-red-500" /> por tu humilde servidor.
        </p>
        <p className="text-gray-500 text-sm mt-4">&copy; {new Date().getFullYear()} Todos los derechos reservados.</p>
      </div>
    </motion.footer>
  );
};

export default Footer;