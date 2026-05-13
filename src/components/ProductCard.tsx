import { ShoppingCart, Star, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

type ProductProps = {
  id: string;
  title: string;
  image: string;
  category: string;
  price: number;
  oldPrice?: number;
  discount?: string;
  rating: number;
};

export default function ProductCard({ product }: { product: ProductProps }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      className="group relative glass rounded-2xl overflow-hidden hover:border-neon-green/50 transition-all duration-300"
    >
      {/* Badge */}
      {product.discount && (
        <div className="absolute top-4 left-4 z-10 bg-neon-orange text-dark-bg text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
          {product.discount}
        </div>
      )}

      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <Link
            to={`/product/${product.id}`}
            className="w-full py-2 bg-neon-green text-dark-bg font-bold rounded-lg text-sm text-center font-bengali"
          >
            অর্ডার করুন
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        <div className="flex justify-between items-start">
          <span className="text-[10px] font-display text-neon-green uppercase tracking-widest">{product.category}</span>
          <div className="flex items-center gap-1 text-neon-orange">
            <Star size={12} className="fill-current" />
            <span className="text-[10px] font-bold">{product.rating}</span>
          </div>
        </div>

        <Link to={`/product/${product.id}`} className="block">
          <h3 className="font-bengali font-bold text-gray-200 group-hover:text-neon-green transition-colors line-clamp-1">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center gap-3">
          <span className="font-display font-extrabold text-neon-green">৳{product.price}</span>
          {product.oldPrice && (
            <span className="text-xs text-gray-500 line-through">৳{product.oldPrice}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
