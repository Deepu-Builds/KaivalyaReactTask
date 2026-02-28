import { useState, useContext } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

const Checkout = () => {
  const { cart, totalAmount, dispatch } = useContext(CartContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
    email: "",
    phone: "",
    paymentMethod: "card",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (cart.length === 0) {
      navigate("/", { replace: true });
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePlaceOrder = () => {
    const { name, address, city, zip, email, phone } = formData;

    if (!name || !address || !city || !zip || !email || !phone) {
      setError("Please fill all required fields");
      return;
    }

    const orderData = {
      orderId: Math.floor(Math.random() * 1000000),
      items: cart,
      total: totalAmount,
      shipping: formData,
    };

    dispatch({ type: "CLEAR_CART" });

    navigate("/order-success", { state: orderData });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
      {/* Form Section */}
      <div className="md:col-span-2">
        <h1 className="text-3xl font-semibold mb-8">Checkout</h1>

        {error && (
          <div className="bg-red-100 text-red-600 p-3 mb-4 rounded">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />
          <input
            name="address"
            placeholder="Address"
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />
          <input
            name="city"
            placeholder="City"
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />
          <input
            name="zip"
            placeholder="ZIP Code"
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />
          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />
          <input
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />
        </div>

        {/* Payment Method */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Payment Method</h2>

          <div className="space-y-2">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                onChange={handleChange}
                defaultChecked
              />
              Card
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="paymentMethod"
                value="upi"
                onChange={handleChange}
              />
              UPI
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                onChange={handleChange}
              />
              Cash on Delivery
            </label>
          </div>
        </div>

        <button
          onClick={handlePlaceOrder}
          className="bg-black text-white px-6 py-3 rounded mt-8"
        >
          Place Order
        </button>
      </div>

      {/* Order Summary */}
      <div className="border rounded-xl p-6 h-fit">
        <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

        {cart.map((item) => (
          <div key={item.id} className="flex justify-between mb-2">
            <span>{item.title.slice(0, 20)}...</span>
            <span>{formatPrice((item.price * item.quantity).toFixed(2))}</span>
          </div>
        ))}

        <hr className="my-4" />

        <div className="flex justify-between font-bold">
          <span>Total</span>
          <span>₹ {totalAmount.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
