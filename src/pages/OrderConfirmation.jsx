import { useLocation, useNavigate } from "react-router-dom";
import { formatPrice } from "../utils/formatPrice";
import { FaCheckCircle } from "react-icons/fa";

const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const order = location.state;

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <h2 className="text-2xl font-semibold mb-4">
          No Order Found
        </h2>
        <button
          onClick={() => navigate("/")}
          className="bg-black text-white px-6 py-3 rounded-xl"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">

      <div className="bg-white border border-gray-100 rounded-2xl p-10 shadow-sm">

        <div className="flex flex-col items-center text-center mb-10">
          <FaCheckCircle className="text-green-500 text-6xl mb-4" />
          <h1 className="text-3xl font-bold">
            Order Successfully Placed!
          </h1>
          <p className="text-gray-600 mt-2">
            Thank you for your purchase.
          </p>
        </div>

        <div className="mb-8">
          <p className="text-gray-500">Order ID</p>
          <p className="font-semibold text-lg">
            #{order.orderId}
          </p>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">
            Order Summary
          </h2>

          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between mb-2"
            >
              <span>
                {item.title.slice(0, 25)} × {item.quantity}
              </span>
              <span>
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}

          <hr className="my-4" />

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">
            Shipping Details
          </h2>

          <p>{order.shipping.name}</p>
          <p>{order.shipping.address}</p>
          <p>
            {order.shipping.city}, {order.shipping.zip}
          </p>
          <p>{order.shipping.email}</p>
          <p>{order.shipping.phone}</p>
        </div>

        <button
          onClick={() => navigate("/")}
          className="w-full bg-black text-white py-4 rounded-xl hover:bg-gray-900 transition"
        >
          Continue Shopping
        </button>

      </div>
    </div>
  );
};

export default OrderConfirmation;