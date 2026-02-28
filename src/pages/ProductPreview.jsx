import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";
import QuantitySelector from "../components/product/QuantitySelector";
import ProductCard from "../components/product/ProductCard";
import { FaStar } from "react-icons/fa";

const ProductPreview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dispatch } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        // Fetch main product
        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }

        const data = await response.json();
        setProduct(data);

        // Fetch related products by category
        const relatedRes = await fetch(
          `https://fakestoreapi.com/products/category/${data.category}`
        );

        const relatedData = await relatedRes.json();

        const filtered = relatedData
          .filter((item) => item.id !== data.id)
          .slice(0, 4);

        setRelatedProducts(filtered);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;

    dispatch({
      type: "ADD_TO_CART",
      payload: {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity,
      },
    });

    navigate("/cart");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-60">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-black"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-20 text-red-500">
        {error}
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* Product Section */}
      <div className="grid md:grid-cols-2 gap-16 mb-20">

        {/* Image */}
        <div className="bg-white p-10 rounded-2xl border border-gray-100 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="h-96 object-contain"
          />
        </div>

        {/* Details */}
        <div>
          <p className="text-sm uppercase text-gray-500 tracking-wide mb-2">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold mb-4">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center text-yellow-500">
              <FaStar />
              <span className="ml-2 font-medium text-gray-800">
                {product.rating?.rate || 4.5}
              </span>
            </div>
            <span className="text-gray-500 text-sm">
              ({product.rating?.count || 100} reviews)
            </span>
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            {product.description}
          </p>

          <p className="text-2xl font-bold mb-8">
            {formatPrice(product.price)}
          </p>

          <QuantitySelector
            quantity={quantity}
            setQuantity={setQuantity}
          />

          <button
            onClick={handleAddToCart}
            className="w-full bg-black text-white py-4 rounded-xl 
            hover:bg-gray-900 transition duration-300 font-medium mt-6"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-10">
            You may also like
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductPreview;