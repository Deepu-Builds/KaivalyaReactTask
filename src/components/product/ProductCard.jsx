import { useNavigate } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice";
import { FaStar } from "react-icons/fa";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="group bg-white rounded-2xl p-6 border border-gray-100 
      hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-56 flex items-center justify-center bg-gray-50 rounded-xl mb-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 object-contain transition-transform duration-300 group-hover:scale-105"
        />

        {/* Category Badge */}
        <span className="absolute top-3 left-3 text-xs bg-black text-white px-3 py-1 rounded-full">
          {product.category}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-semibold text-lg leading-snug mb-3 line-clamp-2">
        {product.title}
      </h3>

      {/* Rating */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex items-center text-yellow-500 text-sm">
          <FaStar />
          <span className="ml-1 font-medium text-gray-800">
            {product.rating?.rate || 4.5}
          </span>
        </div>
        <span className="text-gray-500 text-sm">
          ({product.rating?.count || 120} reviews)
        </span>
      </div>

      {/* Price */}
      <p className="text-xl font-bold mb-4">
        {formatPrice(product.price)}
      </p>

      {/* View Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          navigate(`/product/${product.id}`);
        }}
        className="w-full border border-black py-2 rounded-xl 
        hover:bg-black hover:text-white transition duration-300 text-sm font-medium"
      >
        View Details
      </button>
    </div>
  );
};

export default ProductCard;